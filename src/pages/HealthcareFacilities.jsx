import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  MapPin, 
  Ambulance, 
  Table as TableIcon, 
  LayoutGrid, 
  ExternalLink,
  ShieldCheck,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, FacilityTypeBadge } from '../components/common/StatusBadge';

export const HealthcareFacilities = () => {
  const { facilities, setCurrentTab } = useApp();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  const facilityTypes = [
    'All Types',
    'District Hospital',
    'Sub District Hospital',
    'Rural Hospital',
    'Primary Health Center'
  ];

  // Filtering logic
  const filteredFacilities = facilities.filter(f => {
    // Search query
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      const matchName = (f.name || '').toLowerCase().includes(q);
      const matchShort = (f.shortName || '').toLowerCase().includes(q);
      const matchArea = (f.villageArea || '').toLowerCase().includes(q);
      const matchType = (f.type || '').toLowerCase().includes(q);
      const matchShortType = (f.shortType || '').toLowerCase().includes(q);
      if (!matchName && !matchShort && !matchArea && !matchType && !matchShortType) return false;
    }

    // Type filter
    if (selectedType !== 'All Types') {
      const normFilter = selectedType.toLowerCase().replace('centre', 'center');
      const normType = (f.type || '').toLowerCase().replace('centre', 'center');
      if (f.type !== selectedType && f.shortType !== selectedType && !normType.includes(normFilter)) {
        return false;
      }
    }

    // Status filter
    if (selectedStatus !== 'All') {
      if (selectedStatus === 'Included in Baseline' && f.status !== 'Included in baseline') return false;
      if (selectedStatus === 'High Confidence' && f.coordinateConfidence !== 'high') return false;
      if (selectedStatus === 'Analysis Ready' && !f.analysisReady) return false;
    }

    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2.5 py-0.5 rounded-full border border-tealhealth-200">
              Healthcare Facilities Directory
            </span>
            <span className="text-xs text-slate-400">• Buldhana District Baseline (v0.3)</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Buldhana Public Healthcare Facilities
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
            Directory of public healthcare facilities in Buldhana District with verified facility-level coordinates, ambulance deployments, and official portal records.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-slate-100 text-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                viewMode === 'grid' ? 'bg-white text-tealhealth-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid size={15} />
              <span>Card Grid</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                viewMode === 'table' ? 'bg-white text-tealhealth-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TableIcon size={15} />
              <span>Data Table</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scope Context Note */}
      <div className="bg-sky-50/70 border border-sky-200 p-4 rounded-xl flex items-start gap-3 text-xs text-sky-950">
        <Info size={18} className="text-sky-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-sky-900">Data Coverage & Modeling Scope</p>
          <p className="mt-0.5 text-sky-800 leading-relaxed">
            68 government facilities are listed in the official district inventory; 8 facilities currently have facility-level coordinates included in the baseline accessibility model.
            The remaining 60 facilities (including Sub-Centres and Community Health Centres) are documented in the official directory but lack verified facility-level coordinates and are excluded from straight-line modeling to maintain data integrity.
          </p>
        </div>
      </div>

      {/* Search and Filters Strip */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-card space-y-3">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by facility name, taluka, type (e.g. DH, RH, PHC)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 hover:bg-slate-100/80 focus:bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-tealhealth-600/20 focus:border-tealhealth-600"
            />
          </div>

          {/* Dropdown Filters */}
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-medium focus:ring-1 focus:ring-tealhealth-600"
            >
              {facilityTypes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-medium focus:ring-1 focus:ring-tealhealth-600"
            >
              <option value="All">All Baseline Statuses</option>
              <option value="Included in Baseline">Included in Baseline (8)</option>
              <option value="High Confidence">High Confidence Coordinates</option>
              <option value="Analysis Ready">Analysis Ready</option>
            </select>

            {(searchTerm || selectedType !== 'All Types' || selectedStatus !== 'All') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('All Types');
                  setSelectedStatus('All');
                }}
                className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2 py-1"
              >
                Clear Filters
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Facilities Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Showing <strong>{filteredFacilities.length}</strong> modeled facilities with verified coordinates (68 in district inventory)</span>
        <span>Click on any facility to locate it on the GIS map</span>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredFacilities.map((fac) => (
            <div
              key={fac.id}
              onClick={() => setCurrentTab('map', fac.id, 'facility')}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-tealhealth-300 transition-all p-5 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Top Badge Strip */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <FacilityTypeBadge type={fac.type} />
                  <StatusBadge status={fac.status} size="sm" />
                </div>

                {/* Facility Name */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-tealhealth-800 transition-colors leading-snug">
                  {fac.name}
                </h3>
                
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin size={13} className="text-tealhealth-700 shrink-0" />
                  <span>Taluka: <strong className="text-slate-700">{fac.villageArea}</strong></span>
                  <span className="text-slate-300">•</span>
                  <span>{fac.shortType}</span>
                </p>

                {/* Quick Facility Metrics */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 rounded-xl p-2.5 my-3.5 border border-slate-100 text-center">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Govt Amb.</span>
                    <p className="text-sm font-bold text-tealhealth-800 flex items-center justify-center gap-1 mt-0.5">
                      <Ambulance size={13} className="text-tealhealth-700" />
                      {fac.governmentAmbulances ?? 0}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">108 MEMS</span>
                    <p className="text-sm font-bold text-emerald-700 flex items-center justify-center gap-1 mt-0.5">
                      <Ambulance size={13} className="text-emerald-600" />
                      {fac.mems108Ambulances ?? 0}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Confidence</span>
                    <p className="text-xs font-bold text-slate-800 flex items-center justify-center gap-1 mt-0.5 capitalize">
                      <ShieldCheck size={13} className="text-emerald-600" />
                      {fac.coordinateConfidence}
                    </p>
                  </div>
                </div>

                {/* Coordinate & Model Provenance */}
                <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50/60 p-2.5 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Coordinate Level:</span>
                    <span className="font-mono text-[10px] font-semibold text-slate-700 bg-slate-200/60 px-1.5 py-0.5 rounded">
                      {fac.coordinateStatus}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Source:</span>
                    <span className="font-medium text-slate-700 truncate max-w-[170px]" title={fac.coordinateSource}>
                      {fac.coordinateSource}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Coordinates:</span>
                    <span className="font-mono text-[10px] text-slate-700">
                      {fac.lat.toFixed(4)}°N, {fac.lng.toFixed(4)}°E
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">ID: {fac.id}</span>
                {fac.officialSourceUrl ? (
                  <a
                    href={fac.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-bold text-tealhealth-700 hover:text-tealhealth-800 flex items-center gap-1"
                  >
                    <span>Official Portal</span>
                    <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="text-xs font-bold text-tealhealth-700 group-hover:text-tealhealth-800 flex items-center gap-1">
                    <span>View on Map →</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase font-bold text-slate-500">
                  <th className="py-3 px-4">Facility Name & ID</th>
                  <th className="py-3 px-3">Type</th>
                  <th className="py-3 px-3">Taluka / Area</th>
                  <th className="py-3 px-2 text-center">Govt Amb.</th>
                  <th className="py-3 px-2 text-center">108 MEMS</th>
                  <th className="py-3 px-3">Coordinate Confidence</th>
                  <th className="py-3 px-3 text-center">Baseline Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredFacilities.map((fac) => (
                  <tr
                    key={fac.id}
                    onClick={() => setCurrentTab('map', fac.id, 'facility')}
                    className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      <div className="flex items-center gap-2">
                        <Building2 size={16} className="text-tealhealth-700 shrink-0" />
                        <div>
                          <span>{fac.name}</span>
                          <span className="block text-[10px] text-slate-400 font-mono font-normal">{fac.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3">
                      <FacilityTypeBadge type={fac.type} />
                    </td>
                    <td className="py-3.5 px-3 font-medium text-slate-800">
                      {fac.villageArea}
                    </td>
                    <td className="py-3.5 px-2 text-center font-bold text-tealhealth-800 font-mono">
                      {fac.governmentAmbulances ?? 0}
                    </td>
                    <td className="py-3.5 px-2 text-center font-semibold text-emerald-700">
                      {fac.mems108Ambulances ?? 0}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                        <span className="text-[11px] font-semibold text-slate-800 capitalize">
                          {fac.coordinateConfidence}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          ({fac.coordinateStatus})
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-center">
                      <StatusBadge status={fac.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {fac.officialSourceUrl && (
                          <a
                            href={fac.officialSourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold text-[11px] inline-flex items-center gap-1 transition-colors"
                          >
                            <span>Registry</span>
                            <ExternalLink size={11} />
                          </a>
                        )}
                        <button
                          onClick={() => setCurrentTab('map', fac.id, 'facility')}
                          className="px-2.5 py-1 bg-tealhealth-50 hover:bg-tealhealth-100 text-tealhealth-800 rounded-lg font-semibold text-[11px] border border-tealhealth-200 transition-colors"
                        >
                          View on Map
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
