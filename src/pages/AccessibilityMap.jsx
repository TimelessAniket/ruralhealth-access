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
  Sparkles, 
  Bed, 
  Ambulance, 
  ShieldCheck, 
  Stethoscope,
  Maximize2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LeafletMap } from '../components/map/LeafletMap';
import { StatusBadge, FacilityTypeBadge } from '../components/common/StatusBadge';
import { FACILITY_TYPES } from '../data/facilitiesData';

export const AccessibilityMap = () => {
  const { 
    villages, 
    facilities, 
    selectedVillage, 
    setSelectedVillageId, 
    selectedFacility, 
    setSelectedFacilityId,
    openFacilityModal,
    setCurrentTab
  } = useApp();

  const [activeEntityMode, setActiveEntityMode] = useState('village'); // 'village' or 'facility'
  const [facilityTypeFilter, setFacilityTypeFilter] = useState('All Types');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchLocation, setSearchLocation] = useState('');

  // Handle map selection callback
  const handleSelectEntity = (type, entity) => {
    setActiveEntityMode(type);
  };

  // Filtered lists for quick selection
  const filteredVillages = villages.filter(v => {
    if (statusFilter !== 'All' && v.accessibilityCategory !== statusFilter) return false;
    if (searchLocation && !v.name.toLowerCase().includes(searchLocation.toLowerCase())) return false;
    return true;
  });

  const filteredFacilities = facilities.filter(f => {
    if (facilityTypeFilter !== 'All Types' && f.type !== facilityTypeFilter) return false;
    if (searchLocation && !f.name.toLowerCase().includes(searchLocation.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-4 pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-card">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2 py-0.5 rounded border border-tealhealth-200">
              Dedicated GIS Engine
            </span>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Spatial Accessibility GIS Map
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Full-scale GIS spatial layer visualizing healthcare catchment zones, facility tiers, and village transit friction.
          </p>
        </div>

        {/* Global coordinate badge */}
        <div className="hidden lg:flex items-center gap-2 text-xs font-mono bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600">
          <Navigation size={13} className="text-tealhealth-700" />
          <span>Devgad Block: 16.3950° N, 73.3950° E</span>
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
            {FACILITY_TYPES.map(t => (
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
            <option value="Good">Good (&lt;5km)</option>
            <option value="Moderate">Moderate (5–8km)</option>
            <option value="Poor">Poor (&gt;8km)</option>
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
                  <StatusBadge status={selectedVillage.accessibilityCategory} size="sm" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5 mt-1">
                  <MapPin size={20} className="text-sky-600 shrink-0" />
                  <span>{selectedVillage.name}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Block: {selectedVillage.district} • Coordinates: {selectedVillage.lat.toFixed(4)}°N, {selectedVillage.lng.toFixed(4)}°E
                </p>
              </div>

              {/* Village Stats Grid */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Population</span>
                  <p className="text-base font-bold text-slate-800 mt-0.5">
                    {selectedVillage.population.toLocaleString()}
                  </p>
                  <span className="text-[10px] text-slate-500">{selectedVillage.households} Households</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Accessibility Score</span>
                  <p className="text-base font-bold text-tealhealth-800 mt-0.5">
                    {selectedVillage.accessibilityScore}/100
                  </p>
                  <span className="text-[10px] text-emerald-600 font-semibold">{selectedVillage.accessibilityCategory} Access</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Nearest Facility Distance</span>
                  <p className="text-base font-bold text-sky-900 mt-0.5">
                    {selectedVillage.distance} km
                  </p>
                  <span className="text-[10px] text-slate-500">{selectedVillage.roadCondition.split('/')[0]}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Estimated Travel Time</span>
                  <p className="text-base font-bold text-amber-900 mt-0.5">
                    {selectedVillage.travelTime} min
                  </p>
                  <span className="text-[10px] text-slate-500">{selectedVillage.publicTransportFrequency}</span>
                </div>
              </div>

              {/* Nearest Facility Connection Callout */}
              <div className="p-3.5 bg-tealhealth-50/70 rounded-xl border border-tealhealth-200/80 text-xs">
                <div className="flex items-center justify-between text-tealhealth-900 mb-1">
                  <span className="font-bold flex items-center gap-1.5">
                    <Building2 size={15} className="text-tealhealth-700" />
                    Nearest Provider
                  </span>
                  <span className="text-[10px] bg-tealhealth-200/60 font-semibold px-2 py-0.5 rounded text-tealhealth-900">
                    {selectedVillage.nearestFacilityType}
                  </span>
                </div>
                <p className="font-semibold text-slate-900 text-sm">{selectedVillage.nearestFacilityName}</p>
                <p className="text-[11px] text-slate-600 mt-1">{selectedVillage.summaryNote}</p>
              </div>

              {/* Quick Village Switcher Dropdown */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Select Another Village to Inspect
                </label>
                <select
                  value={selectedVillage.id}
                  onChange={(e) => setSelectedVillageId(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 font-medium focus:ring-1 focus:ring-tealhealth-600"
                >
                  {villages.map(v => (
                    <option key={v.id} value={v.id}>
                      {v.name} (Pop: {v.population.toLocaleString()} | {v.distance} km - {v.accessibilityCategory})
                    </option>
                  ))}
                </select>
              </div>

              {/* Deep Dive Button */}
              <button
                onClick={() => setCurrentTab('analysis', selectedVillage.id, 'village')}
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
                  <FacilityTypeBadge type={selectedFacility.type} />
                  <StatusBadge status={selectedFacility.status} size="sm" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-1.5 mt-1">
                  <Building2 size={20} className="text-tealhealth-700 shrink-0" />
                  <span>{selectedFacility.name}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedFacility.tierLevel} • Area: {selectedFacility.villageArea}
                </p>
              </div>

              {/* Capacity Highlights */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Inpatient Beds</span>
                  <p className="text-base font-bold text-slate-800 mt-0.5 flex items-center gap-1">
                    <Bed size={15} className="text-tealhealth-700" />
                    {selectedFacility.bedCapacity} Beds
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Medical Doctors</span>
                  <p className="text-base font-bold text-slate-800 mt-0.5 flex items-center gap-1">
                    <Stethoscope size={15} className="text-tealhealth-700" />
                    {selectedFacility.doctorCount} Doctors
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Operating Hours</span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">
                    {selectedFacility.operationalHours}
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">108 Ambulance</span>
                  <p className="text-xs font-bold text-emerald-700 mt-0.5 flex items-center gap-1">
                    <Ambulance size={14} />
                    {selectedFacility.ambulanceAvailable ? "Available" : "On Call"}
                  </p>
                </div>
              </div>

              {/* Medical Services Showcase on Map Panel */}
              <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/50">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-tealhealth-700" />
                    Medical Services Portfolio
                  </p>
                  <span className="text-[10px] font-semibold bg-tealhealth-100 text-tealhealth-800 px-1.5 py-0.2 rounded">
                    {selectedFacility.medicalServices.length} Active Services
                  </span>
                </div>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {selectedFacility.medicalServices.slice(0, 5).map((srv, i) => (
                    <div key={i} className="text-[11px] p-2 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                      <span className="text-slate-800 font-medium truncate max-w-[180px]">{srv.name}</span>
                      <span className="text-[10px] text-tealhealth-700 font-semibold">{srv.availability}</span>
                    </div>
                  ))}
                  {selectedFacility.medicalServices.length > 5 && (
                    <p className="text-[10px] text-center text-slate-500 pt-1">
                      +{selectedFacility.medicalServices.length - 5} additional specialized services
                    </p>
                  )}
                </div>
              </div>

              {/* Switch Facility Dropdown */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Select Facility to Inspect
                </label>
                <select
                  value={selectedFacility.id}
                  onChange={(e) => setSelectedFacilityId(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 font-medium focus:ring-1 focus:ring-tealhealth-600"
                >
                  {facilities.map(f => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.shortType} - {f.bedCapacity} Beds)
                    </option>
                  ))}
                </select>
              </div>

              {/* Open Complete Medical Services Modal */}
              <button
                onClick={() => openFacilityModal(selectedFacility)}
                className="w-full py-2 bg-tealhealth-700 hover:bg-tealhealth-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <Sparkles size={14} />
                <span>Open Full Medical Services Catalogue</span>
              </button>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
