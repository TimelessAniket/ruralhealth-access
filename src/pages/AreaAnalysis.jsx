import React, { useState } from 'react';
import { 
  MapPin, 
  Building2, 
  Clock, 
  Compass, 
  Users, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Layers, 
  BarChart2, 
  ShieldCheck,
  Stethoscope,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { useApp } from '../context/AppContext';
import { StatusBadge, FacilityTypeBadge } from '../components/common/StatusBadge';
import { getFacilityById } from '../data/facilitiesData';

export const AreaAnalysis = () => {
  const { villages, selectedVillageId, setSelectedVillageId, selectedVillage, openFacilityModal, setCurrentTab } = useApp();
  const [compareVillages, setCompareVillages] = useState(['vlg-1', 'vlg-2', 'vlg-3', 'vlg-9', 'vlg-12']);

  const nearestFacility = getFacilityById(selectedVillage.nearestFacilityId);

  // Radar data for Accessibility Factors
  const factorsData = [
    { factor: 'Distance Proximity', value: selectedVillage.factors.distanceScore, fullMark: 100 },
    { factor: 'Travel Time Speed', value: selectedVillage.factors.travelTimeScore, fullMark: 100 },
    { factor: 'Facility Capability', value: selectedVillage.factors.facilityCapabilityScore, fullMark: 100 },
    { factor: 'Road Connectivity', value: selectedVillage.factors.connectivityScore, fullMark: 100 },
    { factor: 'Demographic Capacity', value: selectedVillage.factors.populationPressureScore, fullMark: 100 }
  ];

  // Comparison chart dataset
  const comparisonData = villages.filter(v => compareVillages.includes(v.id)).map(v => ({
    name: v.name,
    score: v.accessibilityScore,
    distance: v.distance,
    travelTime: v.travelTime,
    status: v.accessibilityCategory
  }));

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

  // Color logic for circular score gauge
  const getScoreColor = (score) => {
    if (score >= 70) return { stroke: '#0d9488', text: 'text-tealhealth-800', bg: 'bg-tealhealth-50', border: 'border-tealhealth-200' };
    if (score >= 50) return { stroke: '#f59e0b', text: 'text-amber-800', bg: 'bg-amber-50', border: 'border-amber-200' };
    return { stroke: '#ef4444', text: 'text-rose-800', bg: 'bg-rose-50', border: 'border-rose-200' };
  };

  const scoreTheme = getScoreColor(selectedVillage.accessibilityScore);
  const strokeDashoffset = 283 - (283 * selectedVillage.accessibilityScore) / 100;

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
              <span className="text-xs text-slate-400">• Devgad Study Block</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Area Healthcare Accessibility Analysis
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Deep-dive geospatial breakdown of distances, travel friction, medical service catchment, and access metrics.
            </p>
          </div>

          {/* Village Selector Dropdown */}
          <div className="w-full lg:w-80">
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
                  {vlg.name} (Pop: {vlg.population.toLocaleString()} — {vlg.accessibilityCategory} Access: {vlg.accessibilityScore}/100)
                </option>
              ))}
            </select>
          </div>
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
                  <span>{selectedVillage.name}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1 font-mono">
                  Coordinates: {selectedVillage.lat.toFixed(4)}° N, {selectedVillage.lng.toFixed(4)}° E
                </p>
              </div>

              <StatusBadge status={selectedVillage.accessibilityCategory} size="md" />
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
                    {selectedVillage.accessibilityScore}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    out of 100
                  </span>
                </div>
              </div>

              <div className="mt-3">
                <p className={`text-xs font-bold ${scoreTheme.text}`}>
                  {selectedVillage.accessibilityCategory} Healthcare Accessibility Index
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 max-w-xs">
                  Composite rating weighted by distance, road terrain friction, and facility medical capabilities.
                </p>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Population</span>
                <p className="text-lg font-bold text-slate-900 mt-0.5">
                  {selectedVillage.population.toLocaleString()}
                </p>
                <span className="text-[10px] text-slate-500">{selectedVillage.households} Households</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Road & Terrain</span>
                <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">
                  {selectedVillage.terrainType.split('/')[0]}
                </p>
                <span className="text-[10px] text-slate-500 truncate block">{selectedVillage.roadCondition.split('/')[0]}</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Distance to Facility</span>
                <p className="text-lg font-bold text-sky-900 mt-0.5">
                  {selectedVillage.distance} km
                </p>
                <span className="text-[10px] text-slate-500">Euclidean & Road avg</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Est. Travel Time</span>
                <p className="text-lg font-bold text-amber-900 mt-0.5">
                  {selectedVillage.travelTime} min
                </p>
                <span className="text-[10px] text-slate-500">{selectedVillage.publicTransportFrequency}</span>
              </div>
            </div>
          </div>

          {/* Quick Summary Note */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
            <span className="font-bold text-slate-800">Geospatial Note: </span>
            {selectedVillage.summaryNote}
          </div>

        </div>

        {/* Right Column: Nearest Healthcare Facility & Factors Breakdown (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Nearest Healthcare Facility Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2 py-0.5 rounded border border-tealhealth-200">
                  Primary Serving Healthcare Centre
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1 flex items-center gap-2">
                  <Building2 size={20} className="text-tealhealth-700 shrink-0" />
                  <span>{nearestFacility.name}</span>
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <FacilityTypeBadge type={nearestFacility.type} />
                <StatusBadge status={nearestFacility.status} size="sm" />
              </div>
            </div>

            {/* Facility specs for this village */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs text-slate-700">
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Transit Distance</span>
                <p className="font-bold text-sky-800 text-sm mt-0.5">{selectedVillage.distance} km</p>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Transit Time</span>
                <p className="font-bold text-amber-800 text-sm mt-0.5">{selectedVillage.travelTime} min</p>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Inpatient Beds</span>
                <p className="font-bold text-tealhealth-800 text-sm mt-0.5">{nearestFacility.bedCapacity} Beds</p>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Doctors on Staff</span>
                <p className="font-bold text-slate-900 text-sm mt-0.5">{nearestFacility.doctorCount} Doctors</p>
              </div>
            </div>

            {/* Medical Services Available for this Village */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                  <Sparkles size={14} className="text-tealhealth-700" />
                  Services Accessible within Immediate Range
                </span>
                <span className="text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                  {selectedVillage.availableServicesWithin5km.length} Categories
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {selectedVillage.availableServicesWithin5km.map((srv, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 p-2 bg-white rounded-lg border border-slate-200/80">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-slate-800 font-medium text-[11px]">{srv}</span>
                  </div>
                ))}
              </div>

              {/* Unmet needs */}
              {selectedVillage.unmetNeeds.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200">
                  <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider block mb-1.5">
                    Unmet Healthcare Needs / Gaps at Village Level
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedVillage.unmetNeeds.map((unmet, i) => (
                      <span key={i} className="text-[10px] bg-rose-50 text-rose-800 px-2 py-0.5 rounded-md border border-rose-200 font-medium">
                        ⚠️ {unmet}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Inspect Facility Button */}
            <button
              onClick={() => openFacilityModal(nearestFacility)}
              className="w-full py-2 bg-tealhealth-700 hover:bg-tealhealth-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles size={14} />
              <span>Inspect All Medical Services Offered at {nearestFacility.shortName}</span>
            </button>
          </div>

          {/* Accessibility Factors Breakdown (Radar & Bars) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers size={18} className="text-tealhealth-700" />
                  <span>Accessibility Factor Deconstruction</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Evaluation across the 5 core dimensions of spatial healthcare access
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                Factor Weighting 0-100
              </span>
            </div>

            {/* Progress Bars for 5 Factors */}
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>1. Distance Proximity Factor</span>
                  <span className="text-tealhealth-800 font-bold">{selectedVillage.factors.distanceScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-tealhealth-600 h-full rounded-full" style={{ width: `${selectedVillage.factors.distanceScore}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>2. Travel Time & Speed Factor</span>
                  <span className="text-sky-800 font-bold">{selectedVillage.factors.travelTimeScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-sky-600 h-full rounded-full" style={{ width: `${selectedVillage.factors.travelTimeScore}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>3. Facility Capability & Service Tier</span>
                  <span className="text-emerald-800 font-bold">{selectedVillage.factors.facilityCapabilityScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${selectedVillage.factors.facilityCapabilityScore}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>4. Road Connectivity & Seasonal Resilience</span>
                  <span className="text-amber-800 font-bold">{selectedVillage.factors.connectivityScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: `${selectedVillage.factors.connectivityScore}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>5. Population Pressure Factor</span>
                  <span className="text-purple-800 font-bold">{selectedVillage.factors.populationPressureScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-600 h-full rounded-full" style={{ width: `${selectedVillage.factors.populationPressureScore}%` }}></div>
                </div>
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
              Compare accessibility scores and distance friction across selected rural communities.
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
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'score' ? `${value}/100` : `${value} km`, 
                  name === 'score' ? 'Accessibility Score' : 'Distance'
                ]}
              />
              <Bar dataKey="score" name="Accessibility Score (0-100)" fill="#0d9488" radius={[4, 4, 0, 0]} />
              <Bar dataKey="distance" name="Distance (km)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex items-center justify-center gap-6 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-tealhealth-600"></span>
            <span>Accessibility Score (Index)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-sky-400"></span>
            <span>Distance to Facility (km)</span>
          </span>
        </div>
      </div>

    </div>
  );
};
