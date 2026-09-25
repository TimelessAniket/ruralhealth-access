import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldAlert,
  Sliders,
  Play
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LeafletMap } from '../components/map/LeafletMap';
import { optimizeFacilityLocations } from '../services/facilityOptimizer';
import { EVALUATION_OBJECTIVES } from '../services/candidateEvaluator';
import { haversineKm, calculateAccessScore, calculateCAI, calculatePWAD, PRIMARY_RADIUS_KM, SECONDARY_RADIUS_KM } from '../services/scenarioEngine';

export const FacilityPlanning = () => {
  const { villages, facilities, setSelectedVillageId } = useApp();

  // Control form states
  const [facilityType, setFacilityType] = useState('Primary Health Center');
  const [numberOfFacilities, setNumberOfFacilities] = useState(2);
  const [objective, setObjective] = useState(EVALUATION_OBJECTIVES.PWAD_REDUCTION);
  const [selectedSubdistrict, setSelectedSubdistrict] = useState('ALL');

  // Simulation status states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState(null);
  const [simulationError, setSimulationError] = useState(null);

  // Map visualization mode: 'scenario' (after) vs 'baseline' (before)
  const [mapViewMode, setMapViewMode] = useState('scenario');
  const [mapCenter, setMapCenter] = useState([20.4500, 76.3500]);
  const [mapZoom, setMapZoom] = useState(9);

  // Distinct subdistricts for candidate filtering
  const subdistricts = useMemo(() => {
    const list = [...new Set(villages.map(v => v.subdistrict).filter(Boolean))].sort();
    return ['ALL', ...list];
  }, [villages]);

  // Is referral tier selected
  const isReferralSelected = facilityType.includes('District') || facilityType.includes('General');
  const isReferralZeroGainObjective = isReferralSelected &&
    (objective === EVALUATION_OBJECTIVES.PWAD_REDUCTION || objective === EVALUATION_OBJECTIVES.MEAN_CAI_IMPROVEMENT);

  // Candidate pool count preview
  const candidatePoolCount = useMemo(() => {
    if (selectedSubdistrict === 'ALL') {
      return villages.filter(v => typeof v.lat === 'number' && typeof v.lng === 'number').length;
    }
    return villages.filter(v => v.subdistrict === selectedSubdistrict && typeof v.lat === 'number' && typeof v.lng === 'number').length;
  }, [villages, selectedSubdistrict]);

  // Execute optimization
  const handleRunOptimization = () => {
    setIsAnalyzing(true);
    setSimulationError(null);

    // Yield control to let React render the loading state
    setTimeout(() => {
      try {
        let pool = undefined;
        if (selectedSubdistrict !== 'ALL') {
          pool = villages.filter(v => v.subdistrict === selectedSubdistrict);
        }

        const result = optimizeFacilityLocations({
          villages,
          facilities,
          candidateVillages: pool,
          facilityType,
          numberOfFacilities,
          objective
        });

        setOptimizationResult(result);
        setMapViewMode('scenario');

        // Focus map on first selected candidate if present
        if (result.selectedCandidates && result.selectedCandidates.length > 0) {
          const top = result.selectedCandidates[0];
          setMapCenter([top.lat, top.lng]);
          setMapZoom(10);
        }
      } catch (err) {
        console.error('Optimization error:', err);
        setSimulationError(err.message || 'An error occurred during spatial optimization.');
      } finally {
        setIsAnalyzing(false);
      }
    }, 50);
  };

  // Convert selected candidates into hypothetical facility objects for LeafletMap
  const hypotheticalFacilitiesForMap = useMemo(() => {
    if (!optimizationResult || !optimizationResult.selectedCandidates) return [];
    if (mapViewMode === 'baseline') return [];

    return optimizationResult.selectedCandidates.map(cand => ({
      id: cand.facilityId,
      name: cand.facilityName,
      shortName: cand.facilityId,
      type: cand.facilityType,
      villageArea: cand.subdistrict,
      candidateVillageName: cand.candidateVillageName,
      subdistrict: cand.subdistrict,
      lat: cand.lat,
      lng: cand.lng,
      isHypothetical: true,
      selectedInIteration: cand.iteration,
      marginalGain: cand.marginalGain,
      villagesImproved: cand.impact.villagesImproved,
      populationAffected: cand.impact.populationAffected,
      status: 'Model-Generated Hypothetical'
    }));
  }, [optimizationResult, mapViewMode]);

  // Derive scenario village accessibility metrics in-memory when in scenario view mode
  const displayedVillages = useMemo(() => {
    if (!optimizationResult || mapViewMode === 'baseline' || !optimizationResult.selectedCandidates || optimizationResult.selectedCandidates.length === 0) {
      return villages;
    }

    const hypoFacs = optimizationResult.selectedCandidates;
    const tier = optimizationResult.tier;

    if (tier === 'REFERRAL') {
      // Under Buldhana model, referral does not alter CAI/PWAD
      return villages;
    }

    // Compute updated CAI & PWAD in memory for scenario preview
    return villages.map(v => {
      if (typeof v.lat !== 'number' || typeof v.lng !== 'number') return v;

      let minDP = v.primaryDistanceKm ?? Infinity;
      let minDS = v.secondaryDistanceKm ?? Infinity;

      for (let i = 0; i < hypoFacs.length; i++) {
        const fac = hypoFacs[i];
        const dist = haversineKm(v.lat, v.lng, fac.lat, fac.lng);
        if (tier === 'PRIMARY' && dist < minDP) {
          minDP = dist;
        } else if (tier === 'SECONDARY' && dist < minDS) {
          minDS = dist;
        }
      }

      const P = calculateAccessScore(minDP, PRIMARY_RADIUS_KM);
      const S = calculateAccessScore(minDS, SECONDARY_RADIUS_KM);
      const newCAI = calculateCAI(P, S);
      const newPWAD = calculatePWAD(v.population || 0, newCAI);

      let cat = 'Moderate';
      if (newCAI >= 29.271497) cat = 'Good';
      else if (newCAI < 20.286194) cat = 'Poor';

      return {
        ...v,
        primaryDistanceKm: tier === 'PRIMARY' ? minDP : v.primaryDistanceKm,
        secondaryDistanceKm: tier === 'SECONDARY' ? minDS : v.secondaryDistanceKm,
        coreAccessIndex: newCAI,
        populationWeightedAccessDeficit: newPWAD,
        accessibilityCategory: cat
      };
    });
  }, [villages, optimizationResult, mapViewMode]);

  // Focus map on candidate
  const handleFocusCandidate = (cand) => {
    setMapCenter([cand.lat, cand.lng]);
    setMapZoom(11);
    setSelectedVillageId(cand.candidateVillageId);
  };

  return (
    <div className="space-y-6 pb-16">

      {/* Page Title & Context Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-800 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 flex items-center gap-1.5">
              <Sparkles size={12} className="text-purple-600" />
              AI Decision-Support System
            </span>
            <span className="text-xs text-slate-400">• Buldhana District Baseline (v0.3)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            AI-Assisted Facility Planning
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
            Greedy marginal-gain spatial optimization to screen candidate healthcare facility locations, quantify population-weighted deficit reduction, and project multi-tier accessibility gains.
          </p>
        </div>

        {/* Disclaimer Tag */}
        <div className="flex items-start gap-2 bg-amber-50/80 p-3 rounded-xl border border-amber-200/80 max-w-sm text-xs text-amber-900">
          <ShieldAlert size={16} className="text-amber-700 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            <strong>Decision-Support Screening:</strong> Model-generated hypothetical simulations; not an official government placement decree.
          </p>
        </div>
      </div>

      {/* Main Grid: Control Panel + Simulation Results / Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Column: Parameter Control Panel (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-5">

            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sliders size={18} className="text-tealhealth-700" />
                <h3 className="font-bold text-slate-900 text-sm">Optimization Controls</h3>
              </div>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                Greedy v0.3
              </span>
            </div>

            {/* 1. Facility Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Facility Tier to Model:
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'Primary Health Center', label: 'Primary Health Center (PHC)', tier: 'Primary Tier (6.28 km radius)' },
                  { id: 'Rural Hospital', label: 'Rural Hospital (RH / CHC)', tier: 'Secondary Tier (13.39 km radius)' },
                  { id: 'Sub District Hospital', label: 'Sub-District Hospital (SDH)', tier: 'Referral Tier' }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFacilityType(item.id)}
                    className={`text-left p-3 rounded-xl border transition-all ${
                      facilityType === item.id
                        ? 'border-purple-600 bg-purple-50/50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${facilityType === item.id ? 'text-purple-950' : 'text-slate-800'}`}>
                        {item.label}
                      </span>
                      {facilityType === item.id && (
                        <CheckCircle2 size={15} className="text-purple-600 shrink-0" />
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 block mt-0.5">{item.tier}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Number of Facilities */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">
                  Number of Facilities:
                </label>
                <span className="text-xs font-mono font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                  {numberOfFacilities} {numberOfFacilities === 1 ? 'facility' : 'facilities'}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 3, 4, 5].map(n => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNumberOfFacilities(n)}
                    className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                      numberOfFacilities === n
                        ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Optimization Objective */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Optimization Objective:
              </label>
              <select
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 font-medium"
              >
                <option value={EVALUATION_OBJECTIVES.PWAD_REDUCTION}>
                  Maximize PWAD Reduction (Demographic access deficit)
                </option>
                <option value={EVALUATION_OBJECTIVES.MEAN_CAI_IMPROVEMENT}>
                  Maximize Mean CAI Improvement (Average access score)
                </option>
                <option value={EVALUATION_OBJECTIVES.POPULATION_AFFECTED}>
                  Maximize Population Affected (Benefited residents)
                </option>
                <option value={EVALUATION_OBJECTIVES.VILLAGES_IMPROVED}>
                  Maximize Villages Improved (Settlement coverage)
                </option>
              </select>
            </div>

            {/* 4. Candidate Pool Filter */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">
                  Candidate Village Pool:
                </label>
                <span className="text-[11px] font-semibold text-slate-500">
                  {candidatePoolCount.toLocaleString()} eligible
                </span>
              </div>
              <select
                value={selectedSubdistrict}
                onChange={(e) => setSelectedSubdistrict(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 font-medium"
              >
                {subdistricts.map(sd => (
                  <option key={sd} value={sd}>
                    {sd === 'ALL' ? 'Entire District (All 1,417 Buldhana Villages)' : `Taluka: ${sd}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Referral Guardrail Callout */}
            {isReferralZeroGainObjective && (
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-950">
                  <AlertTriangle size={14} className="text-amber-600 shrink-0" />
                  <span>Referral Model Rule</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Under the Buldhana v0.3 model, referral facilities do not alter CAI or PWAD. Objective gain will be 0.
                  To optimize referral locations, choose <strong>"Maximize Villages Improved"</strong> or <strong>"Maximize Population Affected"</strong>.
                </p>
              </div>
            )}

            {/* Primary Action Button */}
            <button
              onClick={handleRunOptimization}
              disabled={isAnalyzing}
              className={`w-full py-3 px-4 rounded-xl text-xs font-bold text-white shadow-md transition-all flex items-center justify-center gap-2 ${
                isAnalyzing
                  ? 'bg-purple-400 cursor-not-allowed'
                  : 'bg-purple-700 hover:bg-purple-800 active:scale-[0.99] shadow-purple-900/10'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Running Spatial Optimization...</span>
                </>
              ) : (
                <>
                  <Play size={15} className="fill-white" />
                  <span>Run AI Analysis</span>
                </>
              )}
            </button>

            {/* Error notice */}
            {simulationError && (
              <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-xs text-rose-800">
                <p className="font-bold">Optimization Error</p>
                <p className="text-[11px] mt-0.5">{simulationError}</p>
              </div>
            )}

          </div>

          {/* Model Explanation Card */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs text-slate-600 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <Info size={14} className="text-tealhealth-700" />
              <span>How Greedy Marginal Gain Works:</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              <strong>Iteration 1:</strong> Evaluates every candidate village against the 8 real facilities and selects the location offering highest deficit reduction.
            </p>
            <p className="text-[11px] leading-relaxed">
              <strong>Iteration 2+:</strong> Adds candidate #1 to the network in memory, then evaluates all remaining locations to find candidate #2 with maximum marginal gain over iteration #1.
            </p>
          </div>
        </div>

        {/* Right Column: Visualization & Optimization Results (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">

          {/* Summary Impact Banner (When result available) */}
          {optimizationResult && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                    Optimization Results
                  </span>
                  <h2 className="text-base font-bold text-slate-900 mt-1">
                    Modeled Scenario Impact Summary
                  </h2>
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  {optimizationResult.selectedFacilityCount} of {optimizationResult.requestedFacilityCount} {optimizationResult.facilityType} locations modeled
                </div>
              </div>

              {/* 4 Metric Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">

                {/* Mean CAI */}
                <div className="p-3 bg-purple-50/50 rounded-xl border border-purple-100">
                  <span className="text-[10px] font-bold text-purple-700 uppercase">District Mean CAI</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-lg font-black text-slate-900">
                      {optimizationResult.final.meanCAI.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">/ 100</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">
                    +{optimizationResult.totalImprovement.meanCAIImprovement.toFixed(2)} from baseline ({optimizationResult.baseline.meanCAI.toFixed(2)})
                  </span>
                </div>

                {/* Total PWAD */}
                <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100">
                  <span className="text-[10px] font-bold text-rose-700 uppercase">Total Access Deficit</span>
                  <p className="text-lg font-black text-slate-900 mt-1">
                    {Math.round(optimizationResult.final.totalPWAD).toLocaleString()}
                  </p>
                  <span className="text-[10px] font-bold text-emerald-700 block mt-0.5">
                    -{Math.round(optimizationResult.totalImprovement.totalPWADReduction).toLocaleString()} ({optimizationResult.totalImprovement.pwadReductionPercent.toFixed(1)}%)
                  </span>
                </div>

                {/* Villages Improved */}
                <div className="p-3 bg-tealhealth-50/50 rounded-xl border border-tealhealth-100">
                  <span className="text-[10px] font-bold text-tealhealth-800 uppercase">Villages Benefited</span>
                  <p className="text-lg font-black text-slate-900 mt-1">
                    {optimizationResult.selectedCandidates.reduce((acc, c) => acc + (c.impact.villagesImproved || 0), 0)}
                  </p>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    Settlements with closer access
                  </span>
                </div>

                {/* Catchment Population */}
                <div className="p-3 bg-sky-50/50 rounded-xl border border-sky-100">
                  <span className="text-[10px] font-bold text-sky-800 uppercase">Catchment Population</span>
                  <p className="text-lg font-black text-slate-900 mt-1">
                    {optimizationResult.selectedCandidates.reduce((acc, c) => acc + (c.impact.populationAffected || 0), 0).toLocaleString()}
                  </p>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    Residents in improved zones
                  </span>
                </div>

              </div>

              {/* Referral Informational Note */}
              {optimizationResult.note && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <Info size={15} className="text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-[11px] leading-relaxed">{optimizationResult.note}</p>
                </div>
              )}
            </div>
          )}

          {/* Interactive Map Section */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-4">

            {/* Map Header with Before/After Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Geospatial Scenario Canvas
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Visualizing baseline healthcare facilities and model-generated hypothetical placements.
                </p>
              </div>

              {/* Before / After Toggle Buttons */}
              {optimizationResult && (
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
                  <button
                    onClick={() => setMapViewMode('baseline')}
                    className={`px-3 py-1 rounded-lg transition-colors flex items-center gap-1.5 ${
                      mapViewMode === 'baseline'
                        ? 'bg-white text-slate-900 shadow-xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>Baseline Network</span>
                  </button>
                  <button
                    onClick={() => setMapViewMode('scenario')}
                    className={`px-3 py-1 rounded-lg transition-colors flex items-center gap-1.5 ${
                      mapViewMode === 'scenario'
                        ? 'bg-purple-700 text-white shadow-xs font-bold'
                        : 'text-slate-600 hover:text-purple-900'
                    }`}
                  >
                    <Sparkles size={12} />
                    <span>Optimized Scenario</span>
                  </button>
                </div>
              )}
            </div>

            {/* Reused LeafletMap Component */}
            <div className="relative">
              <LeafletMap
                height="480px"
                customVillages={displayedVillages}
                hypotheticalFacilities={hypotheticalFacilitiesForMap}
                centerOverride={mapCenter}
                zoomOverride={mapZoom}
              />
            </div>
          </div>

          {/* Selected Candidates Table / Cards List */}
          {optimizationResult && optimizationResult.selectedCandidates && optimizationResult.selectedCandidates.length > 0 && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Model-Generated Candidate Locations
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Selected iteratively via greedy marginal gain to maximize {optimizationResult.objective}.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-purple-800 bg-purple-50 px-2 py-1 rounded-md border border-purple-200">
                  {optimizationResult.selectedCandidates.length} Selected
                </span>
              </div>

              {/* Candidates Cards */}
              <div className="space-y-3">
                {optimizationResult.selectedCandidates.map(cand => (
                  <div
                    key={cand.facilityId}
                    className="p-4 bg-slate-50 hover:bg-purple-50/30 rounded-xl border border-slate-200 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    {/* Left details */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/70 px-2 py-0.5 rounded">
                          Model-Generated Candidate #{cand.iteration}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">• {cand.facilityId}</span>
                      </div>

                      <h4 className="text-base font-bold text-slate-900">
                        {cand.candidateVillageName}
                      </h4>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                        <span>Taluka: <strong className="text-slate-800">{cand.subdistrict}</strong></span>
                        <span>•</span>
                        <span>Resident Pop: <strong className="text-slate-800">{cand.population?.toLocaleString()}</strong></span>
                        <span>•</span>
                        <span className="font-mono text-[11px] text-slate-500">
                          {cand.lat.toFixed(4)}°N, {cand.lng.toFixed(4)}°E
                        </span>
                      </div>
                    </div>

                    {/* Right marginal metrics */}
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <div className="text-right">
                        <span className="text-[10px] font-bold text-purple-700 uppercase block">Marginal Gain</span>
                        <p className="text-sm font-black text-purple-900">
                          +{typeof cand.marginalGain === 'number' ? cand.marginalGain.toFixed(1) : cand.marginalGain}
                        </p>
                        <span className="text-[10px] text-slate-500">
                          {cand.impact.totalPWADReduction > 0 ? `-${Math.round(cand.impact.totalPWADReduction).toLocaleString()} PWAD` : ''}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-bold text-emerald-700 uppercase block">Impact Catchment</span>
                        <p className="text-sm font-black text-slate-800">
                          {cand.impact.villagesImproved} villages
                        </p>
                        <span className="text-[10px] text-slate-500">
                          {cand.impact.populationAffected.toLocaleString()} people
                        </span>
                      </div>

                      {/* Map Focus Action */}
                      <button
                        onClick={() => handleFocusCandidate(cand)}
                        className="py-2 px-3 bg-white hover:bg-purple-50 text-purple-700 border border-purple-200 rounded-lg text-xs font-semibold shadow-2xs transition-colors flex items-center gap-1.5 shrink-0"
                      >
                        <MapPin size={13} />
                        <span>Focus on Map</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Idle Placeholder (Before first run) */}
          {!optimizationResult && !isAnalyzing && (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-card text-center space-y-3">
              <div className="w-12 h-12 bg-purple-50 text-purple-700 rounded-2xl flex items-center justify-center mx-auto border border-purple-100">
                <Sparkles size={24} />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Ready for AI Facility Optimization
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                Configure your planning parameters in the control panel on the left and click <strong>"Run AI Analysis"</strong> to screen all 1,417 Buldhana villages using greedy marginal deficit reduction.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default FacilityPlanning;
