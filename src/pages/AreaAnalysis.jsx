import React, { useState } from 'react';
import { 
  MapPin, 
  Building2, 
  Clock, 
  Users, 
  Activity, 
  Layers, 
  BarChart2, 
  ShieldCheck, 
  Info,
  Navigation,
  ExternalLink,
  Route,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/common/StatusBadge';

export const AreaAnalysis = () => {
  const { facilities, villages, selectedVillageId, setSelectedVillageId, selectedVillage, setCurrentTab } = useApp();
  
  // Safe village fallback
  const safeVillage = selectedVillage || villages[0] || {};

  // Comparison list defaults to first 5 villages
  const [compareVillages, setCompareVillages] = useState(() => {
    return (villages && villages.length > 0) ? villages.slice(0, 5).map(v => v.id) : [];
  });

  // Toggle village in comparison list
  const toggleCompareVillage = (id) => {
    if (compareVillages.includes(id)) {
      if (compareVillages.length > 2) {
        setCompareVillages(compareVillages.filter(v => v !== id));
      }
    } else {
      if (compareVillages.length < 6) {
        setCompareVillages([...compareVillages, id]);
      }
    }
  };

  // Safe numerical values
  const cai = safeVillage.coreAccessIndex ?? 0;
  const primaryDist = safeVillage.primaryDistanceKm ?? 0;
  const primaryScore = safeVillage.primaryAccessScore ?? 0;
  const secondaryDist = safeVillage.secondaryDistanceKm ?? 0;
  const secondaryScore = safeVillage.secondaryAccessScore ?? 0;
  const referralDist = safeVillage.referralDistanceKm ?? 0;
  const roadIndex = safeVillage.roadConnectivityIndex ?? 0;
  const popDeficit = safeVillage.populationWeightedAccessDeficit ?? 0;
  const population = safeVillage.population ?? 0;
  const households = safeVillage.households ?? 0;
  const lat = safeVillage.lat ?? 0;
  const lng = safeVillage.lng ?? 0;
  const category = safeVillage.accessibilityCategory || 'Moderate';
  const subdistrict = safeVillage.subdistrict || 'Buldana';
  const name = safeVillage.name || 'Selected Village';

  // Find matching facility objects if available in modeled inventory
  const primaryFacilityObj = facilities?.find(f => f.name === safeVillage.nearestPrimaryFacility);
  const secondaryFacilityObj = facilities?.find(f => f.name === safeVillage.nearestSecondaryFacility);
  const referralFacilityObj = facilities?.find(f => f.name === safeVillage.nearestReferralFacility);

  // Comparison chart dataset
  const comparisonData = villages
    .filter(v => compareVillages.includes(v.id))
    .map(v => ({
      name: v.name,
      cai: Number((v.coreAccessIndex ?? 0).toFixed(1)),
      primaryDist: Number((v.primaryDistanceKm ?? 0).toFixed(1)),
      referralDist: Number((v.referralDistanceKm ?? 0).toFixed(1)),
      category: v.accessibilityCategory
    }));

  // Score color helper
  const getScoreColor = (cat, score = 0) => {
    const normalized = (cat || '').toLowerCase();
    if (normalized.includes('good') || score >= 40) {
      return { 
        stroke: '#0d9488', 
        text: 'text-tealhealth-800', 
        bg: 'bg-tealhealth-50', 
        border: 'border-tealhealth-200',
        fill: 'bg-tealhealth-600'
      };
    }
    if (normalized.includes('moderate') || score >= 20) {
      return { 
        stroke: '#f59e0b', 
        text: 'text-amber-800', 
        bg: 'bg-amber-50', 
        border: 'border-amber-200',
        fill: 'bg-amber-500'
      };
    }
    return { 
      stroke: '#ef4444', 
      text: 'text-rose-800', 
      bg: 'bg-rose-50', 
      border: 'border-rose-200',
      fill: 'bg-rose-500'
    };
  };

  const scoreTheme = getScoreColor(category, cai);
  const strokeDashoffset = 283 - (283 * Math.min(Math.max(cai, 0), 100)) / 100;

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner & Village Selector */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2.5 py-0.5 rounded-full border border-tealhealth-200">
                Village-Level Geospatial Audit
              </span>
              <span className="text-xs text-slate-400">• Buldhana District Baseline (v0.3)</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Area Healthcare Accessibility Analysis
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
              Deep-dive geospatial evaluation of multi-tier healthcare facility distances, demographic access deficit, and road connectivity across Buldhana settlements.
            </p>
          </div>

          {/* Village Selector Dropdown */}
          <div className="w-full lg:w-96">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
              Select Rural Village to Analyze
            </label>
            <select
              value={selectedVillageId}
              onChange={(e) => setSelectedVillageId(e.target.value)}
              className="w-full bg-slate-50 hover:bg-slate-100/80 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-tealhealth-600/30 focus:border-tealhealth-600 transition-all shadow-xs"
            >
              {villages.map(vlg => (
                <option key={vlg.id} value={vlg.id}>
                  {vlg.name} ({vlg.subdistrict} — Pop: {(vlg.population ?? 0).toLocaleString()} — CAI: {(vlg.coreAccessIndex ?? 0).toFixed(1)})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Scope Context Callout */}
      <div className="bg-sky-50/70 border border-sky-200 p-4 rounded-xl flex items-start gap-3 text-xs text-sky-950">
        <Info size={18} className="text-sky-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-sky-900">Baseline Geospatial Scope Note</p>
          <p className="mt-0.5 text-sky-800 leading-relaxed">
            The baseline accessibility model currently evaluates proximity using <strong>8 facility-level coordinates</strong> verified from official portals (District Hospital, Sub District Hospital, Rural Hospitals, and Primary Health Centres). 68 public facilities exist in the district directory; facilities lacking verified facility-level coordinates are excluded from straight-line modeling to ensure data fidelity. Travel times are <strong>Not modeled</strong> in baseline v0.3.
          </p>
        </div>
      </div>

      {/* Main Village Profile & Score Meter Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Visual Score Gauge & Core Metrics (5 Cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between space-y-5">
          
          <div>
            {/* Village Name & Badges */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Target Rural Settlement
                </span>
                <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2 mt-0.5">
                  <MapPin size={24} className="text-sky-600 shrink-0" />
                  <span>{name}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1 font-mono">
                  Taluka: <strong className="text-slate-700 font-sans">{subdistrict}</strong> • {lat.toFixed(4)}° N, {lng.toFixed(4)}° E
                </p>
              </div>

              <StatusBadge status={category} size="md" />
            </div>

            {/* Visual Accessibility Score Gauge */}
            <div className="my-6 p-5 rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/50 border border-slate-200/80 flex flex-col items-center justify-center text-center">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background Track */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="#e2e8f0"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  {/* Progress Indicator */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke={scoreTheme.stroke}
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black tracking-tight text-slate-900">
                    {cai.toFixed(1)}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    out of 100
                  </span>
                </div>
              </div>

              <div className="mt-3">
                <p className={`text-xs font-bold ${scoreTheme.text}`}>
                  {category} Core Accessibility Index (CAI)
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 max-w-xs">
                  Straight-line composite proximity score across primary, secondary, and referral facility tiers.
                </p>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Population</span>
                <p className="text-lg font-bold text-slate-900 mt-0.5">
                  {population.toLocaleString()}
                </p>
                <span className="text-[10px] text-slate-500">{households.toLocaleString()} Households</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Road Connectivity</span>
                <p className="text-lg font-bold text-slate-900 mt-0.5">
                  {roadIndex.toFixed(1)} <span className="text-xs font-normal text-slate-400">/ 100</span>
                </p>
                <span className="text-[10px] text-slate-500 truncate block">
                  {safeVillage.roadDataComplete ? 'Road survey complete' : 'Partial road coverage'}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Est. Travel Time</span>
                <p className="text-xs font-bold text-amber-900 mt-1">
                  Travel time: Not modeled
                </p>
                <span className="text-[10px] text-slate-500">Euclidean distance baseline</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Pop-Weighted Deficit</span>
                <p className="text-lg font-bold text-rose-800 mt-0.5">
                  {popDeficit.toFixed(1)}
                </p>
                <span className="text-[10px] text-slate-500">Pop × (100 - CAI) / 100</span>
              </div>
            </div>
          </div>

          {/* Navigation Action */}
          <button
            onClick={() => setCurrentTab('map', safeVillage.id, 'village')}
            className="w-full mt-4 py-2.5 bg-tealhealth-700 hover:bg-tealhealth-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-2"
          >
            <Navigation size={14} />
            <span>Locate {name} on Geospatial Map</span>
          </button>

        </div>

        {/* Right Column: Nearest Healthcare Facilities & Metrics Breakdown (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Nearest Healthcare Facilities Multi-Tier Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2 py-0.5 rounded border border-tealhealth-200">
                Multi-Tier Healthcare Proximity
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-1 flex items-center gap-2">
                <Building2 size={20} className="text-tealhealth-700 shrink-0" />
                <span>Nearest Serving Public Facilities</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Straight-line transit distances and proximity scores evaluated against modeled district infrastructure.
              </p>
            </div>

            {/* 3 Facility Tiers */}
            <div className="space-y-3">
              
              {/* Primary Facility */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold uppercase text-sky-800 bg-sky-100/70 px-2 py-0.5 rounded">
                    Primary Tier (PHC)
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">
                    {safeVillage.nearestPrimaryFacility || 'Not Assigned'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Straight-line distance: <strong className="text-slate-800">{primaryDist.toFixed(1)} km</strong> • Proximity Score: <strong className="text-tealhealth-800">{primaryScore.toFixed(1)}/100</strong>
                  </p>
                </div>
                {primaryFacilityObj && (
                  <button
                    onClick={() => setCurrentTab('map', primaryFacilityObj.id, 'facility')}
                    className="shrink-0 px-3 py-1.5 bg-white hover:bg-slate-100 text-tealhealth-800 rounded-lg font-semibold text-xs border border-slate-200 transition-colors flex items-center gap-1.5"
                  >
                    <span>View on Map</span>
                    <ExternalLink size={12} />
                  </button>
                )}
              </div>

              {/* Secondary Facility */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded">
                    Secondary Tier (RH / SDH)
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">
                    {safeVillage.nearestSecondaryFacility || 'Not Assigned'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Straight-line distance: <strong className="text-slate-800">{secondaryDist.toFixed(1)} km</strong> • Proximity Score: <strong className="text-tealhealth-800">{secondaryScore.toFixed(1)}/100</strong>
                  </p>
                </div>
                {secondaryFacilityObj && (
                  <button
                    onClick={() => setCurrentTab('map', secondaryFacilityObj.id, 'facility')}
                    className="shrink-0 px-3 py-1.5 bg-white hover:bg-slate-100 text-tealhealth-800 rounded-lg font-semibold text-xs border border-slate-200 transition-colors flex items-center gap-1.5"
                  >
                    <span>View on Map</span>
                    <ExternalLink size={12} />
                  </button>
                )}
              </div>

              {/* Referral Facility */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold uppercase text-purple-800 bg-purple-100/70 px-2 py-0.5 rounded">
                    District Referral Tier (DH)
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">
                    {safeVillage.nearestReferralFacility || 'Not Assigned'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Straight-line distance: <strong className="text-slate-800">{referralDist.toFixed(1)} km</strong>
                  </p>
                </div>
                {referralFacilityObj && (
                  <button
                    onClick={() => setCurrentTab('map', referralFacilityObj.id, 'facility')}
                    className="shrink-0 px-3 py-1.5 bg-white hover:bg-slate-100 text-tealhealth-800 rounded-lg font-semibold text-xs border border-slate-200 transition-colors flex items-center gap-1.5"
                  >
                    <span>View on Map</span>
                    <ExternalLink size={12} />
                  </button>
                )}
              </div>

            </div>
          </div>

          {/* Measurable Spatial Accessibility Dimensions */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers size={18} className="text-tealhealth-700" />
                  <span>Measurable Accessibility Indicators</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Individual spatial and demographic metrics evaluated for this settlement
                </p>
              </div>
            </div>

            {/* Metric Clarification Note */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 my-3">
              <span className="font-semibold text-slate-800">Indicator Methodology Note: </span>
              The Core Accessibility Index (CAI) synthesizes proximity across primary (50%), secondary (30%), and referral (20%) facility tiers. Road Connectivity Index and Population-Weighted Deficit are distinct, independent indicators and not internal factors of the CAI calculation.
            </div>

            {/* Progress Bars for Measurable Metrics */}
            <div className="space-y-3.5 text-xs">
              
              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>1. Core Accessibility Index (CAI)</span>
                  <span className="text-tealhealth-800 font-bold">{cai.toFixed(1)} / 100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-tealhealth-600 h-full rounded-full" style={{ width: `${Math.min(Math.max(cai, 0), 100)}%` }}></div>
                </div>
                <span className="text-[11px] text-slate-400">Baseline composite score (Primary 50% + Secondary 30% + Referral 20%)</span>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>2. Primary Access Score</span>
                  <span className="text-sky-800 font-bold">{primaryScore.toFixed(1)} / 100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-sky-600 h-full rounded-full" style={{ width: `${Math.min(Math.max(primaryScore, 0), 100)}%` }}></div>
                </div>
                <span className="text-[11px] text-slate-400">Exponential distance decay to nearest PHC ({primaryDist.toFixed(1)} km)</span>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>3. Secondary Access Score</span>
                  <span className="text-emerald-800 font-bold">{secondaryScore.toFixed(1)} / 100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${Math.min(Math.max(secondaryScore, 0), 100)}%` }}></div>
                </div>
                <span className="text-[11px] text-slate-400">Exponential distance decay to nearest RH/SDH ({secondaryDist.toFixed(1)} km)</span>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>4. Road Connectivity Index</span>
                  <span className="text-amber-800 font-bold">{roadIndex.toFixed(1)} / 100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: `${Math.min(Math.max(roadIndex, 0), 100)}%` }}></div>
                </div>
                <span className="text-[11px] text-slate-400">
                  Road network integration ({safeVillage.roadDataComplete ? 'Complete survey' : 'Partial road survey'})
                </span>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>5. Population-Weighted Accessibility Deficit</span>
                  <span className="text-purple-800 font-bold">{popDeficit.toFixed(1)}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-purple-600 h-full rounded-full" 
                    style={{ width: `${Math.min(Math.max((popDeficit / 2500) * 100, 0), 100)}%` }}
                  ></div>
                </div>
                <span className="text-[11px] text-slate-400">Demographic burden index: Population ({population.toLocaleString()}) × (100 - CAI) / 100</span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Multi-Village Comparative Analysis Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BarChart2 size={18} className="text-tealhealth-700" />
              <span>Multi-Village Comparative Accessibility Benchmark</span>
            </h3>
            <p className="text-xs text-slate-500">
              Compare accessibility scores and facility transit distances across selected Buldhana rural settlements.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {villages.slice(0, 8).map(v => {
              const active = compareVillages.includes(v.id);
              return (
                <button
                  key={v.id}
                  onClick={() => toggleCompareVillage(v.id)}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                    active 
                      ? 'bg-tealhealth-700 text-white border-tealhealth-700 shadow-xs' 
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {v.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Bar Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={comparisonData}
              margin={{ top: 10, right: 10, left: -20, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis domain={[0, 'auto']} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip 
                formatter={(value, name) => [
                  name.includes('Index') ? `${value} / 100` : `${value} km`, 
                  name
                ]}
              />
              <Bar dataKey="cai" name="Core Accessibility Index (0-100)" fill="#0d9488" radius={[4, 4, 0, 0]} />
              <Bar dataKey="primaryDist" name="Primary Facility Distance (km)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="referralDist" name="Referral Facility Distance (km)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-tealhealth-600"></span>
            <span>Core Accessibility Index (CAI)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-sky-400"></span>
            <span>Primary Distance (km)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-amber-500"></span>
            <span>District Referral Distance (km)</span>
          </span>
        </div>
      </div>

    </div>
  );
};
