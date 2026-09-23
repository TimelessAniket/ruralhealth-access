import React, { useState } from 'react';
import { 
  Compass, 
  Search, 
  Filter, 
  MapPin, 
  Building2, 
  Clock, 
  Activity, 
  Users, 
  Navigation, 
  Info, 
  Layers, 
  Ambulance, 
  ShieldCheck, 
  ExternalLink,
  Route,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LeafletMap } from '../components/map/LeafletMap';
import { StatusBadge, FacilityTypeBadge } from '../components/common/StatusBadge';
import { BULDHANA_FACILITY_TYPES } from '../data/buldhanaData';

export const AccessibilityMap = () => {
  const { 
    villages, 
    facilities, 
    selectedVillage, 
    setSelectedVillageId, 
    selectedFacility, 
    setSelectedFacilityId,
    setCurrentTab
  } = useApp();

  const [activeEntityMode, setActiveEntityMode] = useState('village'); // 'village' or 'facility'
  const [facilityTypeFilter, setFacilityTypeFilter] = useState('All Types');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchLocation, setSearchLocation] = useState('');

  // Fallbacks for safe selection
  const safeVillage = selectedVillage || villages[0] || {};
  const safeFacility = selectedFacility || facilities[0] || {};

  // Handle map selection callback from LeafletMap
  const handleSelectEntity = (type, entity) => {
    setActiveEntityMode(type);
    if (type === 'village' && entity?.id) {
      setSelectedVillageId(entity.id);
    } else if (type === 'facility' && entity?.id) {
      setSelectedFacilityId(entity.id);
    }
  };

  return (
    <div className="space-y-4 pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-card">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2 py-0.5 rounded border border-tealhealth-200">
              Dedicated GIS Engine
            </span>
            <span className="text-xs text-slate-400">• Buldhana District Baseline (v0.3)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-0.5">
            Spatial Accessibility GIS Map
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Full-scale GIS spatial layer visualizing healthcare catchment zones, public facility tiers, and rural settlement access indices.
          </p>
        </div>

        {/* Global coordinate badge */}
        <div className="hidden lg:flex items-center gap-2 text-xs font-mono bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600">
          <Navigation size={13} className="text-tealhealth-700" />
          <span>Buldhana District: 20.4500° N, 76.3500° E (1,417 Villages • 8 Facilities)</span>
        </div>
      </div>

      {/* GIS Controls & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3">
        
        {/* Search location */}
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search village or facility on map..."
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-tealhealth-600/20 focus:border-tealhealth-600"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Filter size={13} />
            <span className="font-semibold">Filters:</span>
          </div>

          {/* Facility Type Filter */}
          <select
            value={facilityTypeFilter}
            onChange={(e) => setFacilityTypeFilter(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:ring-1 focus:ring-tealhealth-600"
          >
            {BULDHANA_FACILITY_TYPES.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          {/* Accessibility Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:ring-1 focus:ring-tealhealth-600"
          >
            <option value="All">All Access Statuses</option>
            <option value="Good">Good Access (Top Quartile)</option>
            <option value="Moderate">Moderate Access (Middle)</option>
            <option value="Poor">Poor Access (Bottom Quartile)</option>
          </select>

          {/* Toggle Active Inspector Mode */}
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-100 text-xs">
            <button
              onClick={() => setActiveEntityMode('village')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                activeEntityMode === 'village'
                  ? 'bg-white text-tealhealth-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Village Inspector
            </button>
            <button
              onClick={() => setActiveEntityMode('facility')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                activeEntityMode === 'facility'
                  ? 'bg-white text-tealhealth-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Facility Inspector
            </button>
          </div>

        </div>
      </div>

      {/* Main Map + Side Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Map Canvas (8 Cols on Desktop) */}
        <div className="lg:col-span-8 bg-white p-3 rounded-2xl border border-slate-200 shadow-card">
          <LeafletMap
            height="620px"
            facilityFilter={facilityTypeFilter}
            villageFilter={statusFilter}
            showLegend={true}
            showControls={true}
            allowBuffers={true}
            onSelectEntity={handleSelectEntity}
          />
        </div>

        {/* Selected Location GIS Side Panel (4 Cols on Desktop) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Active Entity Inspector Card */}
          {activeEntityMode === 'village' ? (
            /* Village Details Panel */
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-4">
              
              <div className="border-b border-slate-100 pb-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                    Selected Rural Village
                  </span>
                  <StatusBadge status={safeVillage.accessibilityCategory} size="sm" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5 mt-1">
                  <MapPin size={20} className="text-sky-600 shrink-0" />
                  <span>{safeVillage.name}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Taluka: <strong className="text-slate-700">{safeVillage.subdistrict || safeVillage.district}</strong> • Coordinates: {safeVillage.lat?.toFixed(4)}°N, {safeVillage.lng?.toFixed(4)}°E
                </p>
                <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                  Census Code: {safeVillage.villageCode || safeVillage.id}
                </span>
              </div>

              {/* Village Core Metrics Grid */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Population</span>
                  <p className="text-base font-bold text-slate-800 mt-0.5">
                    {(safeVillage.population ?? 0).toLocaleString()}
                  </p>
                  <span className="text-[10px] text-slate-500">{(safeVillage.households ?? 0).toLocaleString()} Households</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Core Access (CAI)</span>
                  <p className="text-base font-bold text-tealhealth-800 mt-0.5">
                    {(safeVillage.coreAccessIndex ?? 0).toFixed(1)} <span className="text-xs font-normal text-slate-400">/ 100</span>
                  </p>
                  <span className="text-[10px] text-emerald-600 font-semibold">{safeVillage.accessibilityCategory} Category</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Road Connectivity</span>
                  <p className="text-base font-bold text-slate-800 mt-0.5">
                    {(safeVillage.roadConnectivityIndex ?? 0).toFixed(1)} <span className="text-xs font-normal text-slate-400">/ 100</span>
                  </p>
                  <span className="text-[10px] text-slate-500 truncate block">
                    {safeVillage.roadDataComplete ? 'Road survey complete' : 'Partial road coverage'}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Access Deficit</span>
                  <p className="text-base font-bold text-rose-800 mt-0.5">
                    {(safeVillage.populationWeightedAccessDeficit ?? 0).toFixed(1)}
                  </p>
                  <span className="text-[10px] text-slate-500">Local Units: {safeVillage.localHealthFacilityCount ?? 0}</span>
                </div>
              </div>

              {/* Transit & Modeling Scope Callout */}
              <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-xs space-y-1 text-amber-950">
                <div className="flex items-center gap-1.5 font-bold text-amber-900">
                  <Clock size={13} className="text-amber-700" />
                  <span>Transit Modeling Scope:</span>
                </div>
                <div className="grid grid-cols-2 gap-1 text-[11px] text-amber-900">
                  <div>Travel time: <strong className="text-slate-800">Not modeled</strong></div>
                  <div>Road distance: <strong className="text-slate-800">Not modeled</strong></div>
                </div>
                <p className="text-[10px] text-amber-800/90 pt-0.5">
                  Proximity computed via straight-line Haversine formulation against 8 verified district facilities.
                </p>
              </div>

              {/* Nearest Facility Multi-Tier Proximity */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Nearest Serving Facilities (3 Tiers)
                </span>

                {/* Primary Facility */}
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-sky-800 bg-sky-100 px-1.5 py-0.2 rounded">Primary (PHC)</span>
                    <span className="font-bold text-slate-800">{(safeVillage.primaryDistanceKm ?? 0).toFixed(1)} km</span>
                  </div>
                  <p className="font-semibold text-slate-900 mt-1 truncate">{safeVillage.nearestPrimaryFacility || 'Not Assigned'}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Decay Score: <strong className="text-tealhealth-800">{(safeVillage.primaryAccessScore ?? 0).toFixed(1)} / 100</strong>
                  </p>
                </div>

                {/* Secondary Facility */}
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded">Secondary (RH/SDH)</span>
                    <span className="font-bold text-slate-800">{(safeVillage.secondaryDistanceKm ?? 0).toFixed(1)} km</span>
                  </div>
                  <p className="font-semibold text-slate-900 mt-1 truncate">{safeVillage.nearestSecondaryFacility || 'Not Assigned'}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Decay Score: <strong className="text-tealhealth-800">{(safeVillage.secondaryAccessScore ?? 0).toFixed(1)} / 100</strong>
                  </p>
                </div>

                {/* Referral Facility */}
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-purple-800 bg-purple-100 px-1.5 py-0.2 rounded">District Referral (DH)</span>
                    <span className="font-bold text-slate-800">{(safeVillage.referralDistanceKm ?? 0).toFixed(1)} km</span>
                  </div>
                  <p className="font-semibold text-slate-900 mt-1 truncate">{safeVillage.nearestReferralFacility || 'Not Assigned'}</p>
                </div>
              </div>

              {/* Quick Village Switcher Dropdown */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Select Another Village to Inspect
                </label>
                <select
                  value={safeVillage.id}
                  onChange={(e) => setSelectedVillageId(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 font-medium focus:ring-1 focus:ring-tealhealth-600"
                >
                  {villages.map(v => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.subdistrict} | CAI: {(v.coreAccessIndex ?? 0).toFixed(1)} - {v.accessibilityCategory})
                    </option>
                  ))}
                </select>
              </div>

              {/* Deep Dive Button */}
              <button
                onClick={() => setCurrentTab('analysis', safeVillage.id, 'village')}
                className="w-full py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Full Area Accessibility Factor Analysis →</span>
              </button>

            </div>
          ) : (
            /* Facility Details Panel */
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-4">
              
              <div className="border-b border-slate-100 pb-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <FacilityTypeBadge type={safeFacility.type} />
                  <StatusBadge status={safeFacility.status} size="sm" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-1.5 mt-1">
                  <Building2 size={20} className="text-tealhealth-700 shrink-0" />
                  <span>{safeFacility.name}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Taluka / Area: <strong className="text-slate-700">{safeFacility.villageArea}</strong> • {safeFacility.shortType}
                </p>
                <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                  Registry ID: {safeFacility.id}
                </span>
              </div>

              {/* Ambulance Deployments */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Govt Ambulances</span>
                  <p className="text-base font-bold text-tealhealth-800 mt-0.5 flex items-center justify-center gap-1">
                    <Ambulance size={15} className="text-tealhealth-700" />
                    {safeFacility.governmentAmbulances ?? 0}
                  </p>
                  <span className="text-[10px] text-slate-500">Government Fleet</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">108 MEMS Fleet</span>
                  <p className="text-base font-bold text-emerald-700 mt-0.5 flex items-center justify-center gap-1">
                    <Ambulance size={15} className="text-emerald-600" />
                    {safeFacility.mems108Ambulances ?? 0}
                  </p>
                  <span className="text-[10px] text-slate-500">Emergency 108</span>
                </div>
              </div>

              {/* Spatial Coordinates & Provenance */}
              <div className="p-3.5 bg-slate-50/80 rounded-xl border border-slate-200 text-xs space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Geospatial Provenance & Verification
                </span>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Coordinates:</span>
                  <span className="font-mono text-slate-800 font-semibold">
                    {safeFacility.lat?.toFixed(5)}°N, {safeFacility.lng?.toFixed(5)}°E
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Confidence:</span>
                  <span className="font-semibold text-emerald-700 capitalize flex items-center gap-1">
                    <ShieldCheck size={13} />
                    {safeFacility.coordinateConfidence}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Coordinate Level:</span>
                  <span className="font-mono text-[10px] text-slate-700 bg-slate-200/70 px-1.5 py-0.5 rounded">
                    {safeFacility.coordinateStatus}
                  </span>
                </div>

                <div className="text-[11px] pt-1 border-t border-slate-200/60">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Source:</span>
                  <span className="text-slate-700 font-medium">{safeFacility.coordinateSource}</span>
                </div>
              </div>

              {/* External Verification Links */}
              <div className="space-y-1.5 text-xs">
                {safeFacility.officialSourceUrl && (
                  <a
                    href={safeFacility.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-200 font-semibold text-xs flex items-center justify-between transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <ExternalLink size={13} className="text-tealhealth-700" />
                      Official Health Portal Registry
                    </span>
                    <span className="text-[10px] text-slate-400">External →</span>
                  </a>
                )}

                {safeFacility.coordinateSourceUrl && (
                  <a
                    href={safeFacility.coordinateSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-200 font-semibold text-xs flex items-center justify-between transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <ExternalLink size={13} className="text-emerald-700" />
                      Coordinate Verification Source
                    </span>
                    <span className="text-[10px] text-slate-400">Map →</span>
                  </a>
                )}
              </div>

              {/* Switch Facility Dropdown */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Select Facility to Inspect
                </label>
                <select
                  value={safeFacility.id}
                  onChange={(e) => setSelectedFacilityId(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 font-medium focus:ring-1 focus:ring-tealhealth-600"
                >
                  {facilities.map(f => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.shortType} • {f.villageArea})
                    </option>
                  ))}
                </select>
              </div>

              {/* View Directory Button */}
              <button
                onClick={() => setCurrentTab('facilities')}
                className="w-full py-2 bg-tealhealth-700 hover:bg-tealhealth-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View Full Facilities Directory →</span>
              </button>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
