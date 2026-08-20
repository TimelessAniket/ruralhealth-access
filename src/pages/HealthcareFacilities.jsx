import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  Bed, 
  Users, 
  Sparkles, 
  Activity, 
  Ambulance, 
  Stethoscope, 
  CheckCircle2, 
  Table as TableIcon, 
  LayoutGrid, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, FacilityTypeBadge } from '../components/common/StatusBadge';
import { FACILITY_TYPES } from '../data/facilitiesData';

export const HealthcareFacilities = () => {
  const { facilities, openFacilityModal, setCurrentTab } = useApp();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedServiceTag, setSelectedServiceTag] = useState('All Services');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  // Service filter tags
  const serviceFilterTags = [
    'All Services',
    'Emergency 24x7',
    'Institutional Delivery',
    'Inpatient Ward',
    'Diagnostics Lab',
    'Telemedicine (e-Sanjeevani)',
    '108 Ambulance'
  ];

  // Filtering logic
  const filteredFacilities = facilities.filter(f => {
    // Search query
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      const matchName = f.name.toLowerCase().includes(q);
      const matchArea = f.villageArea.toLowerCase().includes(q);
      const matchType = f.type.toLowerCase().includes(q);
      const matchService = f.medicalServices.some(s => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q));
      if (!matchName && !matchArea && !matchType && !matchService) return false;
    }

    // Type filter
    if (selectedType !== 'All Types' && f.type !== selectedType) return false;

    // Status filter
    if (selectedStatus !== 'All' && f.status !== selectedStatus) return false;

    // Service Tag filter
    if (selectedServiceTag !== 'All Services') {
      if (selectedServiceTag === 'Emergency 24x7') {
        const hasEmerg = f.medicalServices.some(s => s.category.toLowerCase().includes('emergency') || s.availability.includes('24x7'));
        if (!hasEmerg) return false;
      } else if (selectedServiceTag === 'Institutional Delivery') {
        const hasDelivery = f.medicalServices.some(s => s.name.toLowerCase().includes('delivery') || s.name.toLowerCase().includes('obstetric'));
        if (!hasDelivery) return false;
      } else if (selectedServiceTag === 'Inpatient Ward') {
        if (f.bedCapacity < 6) return false;
      } else if (selectedServiceTag === 'Diagnostics Lab') {
        const hasLab = f.medicalServices.some(s => s.category.toLowerCase().includes('diagnostics') || s.name.toLowerCase().includes('lab'));
        if (!hasLab) return false;
      } else if (selectedServiceTag === 'Telemedicine (e-Sanjeevani)') {
        const hasTele = f.medicalServices.some(s => s.name.toLowerCase().includes('telemedicine') || s.name.toLowerCase().includes('tele-consultation'));
        if (!hasTele) return false;
      } else if (selectedServiceTag === '108 Ambulance') {
        if (!f.ambulanceAvailable) return false;
      }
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
              Healthcare Directory & Medical Services
            </span>
            <span className="text-xs text-slate-400">• Devgad Study Block</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Public Healthcare Facilities & Services Portfolio
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Comprehensive catalogue of Community Health Centres, Primary Health Centres, and Sub-Centres with operational medical services.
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

      {/* Search and Filters Strip */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-card space-y-3">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search facility name, medical services, area..."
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
              {FACILITY_TYPES.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-medium focus:ring-1 focus:ring-tealhealth-600"
            >
              <option value="All">All Access Statuses</option>
              <option value="Good">Good Status</option>
              <option value="Moderate">Moderate Status</option>
              <option value="Poor">Poor / Strained</option>
            </select>

            {(searchTerm || selectedType !== 'All Types' || selectedStatus !== 'All' || selectedServiceTag !== 'All Services') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('All Types');
                  setSelectedStatus('All');
                  setSelectedServiceTag('All Services');
                }}
                className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2 py-1"
              >
                Clear Filters
              </button>
            )}
          </div>

        </div>

        {/* Quick Medical Service Filter Pills */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-1 flex items-center gap-1">
            <Sparkles size={12} className="text-tealhealth-700" />
            Filter by Service:
          </span>
          {serviceFilterTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedServiceTag(tag)}
              className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                selectedServiceTag === tag
                  ? 'bg-tealhealth-700 text-white border-tealhealth-700 font-semibold shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

      </div>

      {/* Facilities Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Showing <strong>{filteredFacilities.length}</strong> healthcare facilities</span>
        <span>Click on any facility to view its complete medical services catalogue</span>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredFacilities.map((fac) => (
            <div
              key={fac.id}
              onClick={() => openFacilityModal(fac)}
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
                  <span>{fac.villageArea}</span>
                  <span className="text-slate-300">•</span>
                  <span>{fac.tierLevel.split('(')[0]}</span>
                </p>

                {/* Quick Facility Metrics */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 rounded-xl p-2.5 my-3.5 border border-slate-100 text-center">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Beds</span>
                    <p className="text-sm font-bold text-slate-800 flex items-center justify-center gap-1 mt-0.5">
                      <Bed size={13} className="text-tealhealth-700" />
                      {fac.bedCapacity}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Doctors</span>
                    <p className="text-sm font-bold text-slate-800 flex items-center justify-center gap-1 mt-0.5">
                      <Stethoscope size={13} className="text-tealhealth-700" />
                      {fac.doctorCount}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">108 Link</span>
                    <p className="text-xs font-bold text-emerald-700 flex items-center justify-center gap-1 mt-0.5">
                      <Ambulance size={13} />
                      {fac.ambulanceAvailable ? "Active" : "On-Call"}
                    </p>
                  </div>
                </div>

                {/* Medical Services Showcase List */}
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5 flex items-center justify-between">
                    <span>Medical Services Offered</span>
                    <span className="text-tealhealth-700 font-semibold">{fac.medicalServices.length} Total</span>
                  </p>
                  <div className="space-y-1">
                    {fac.medicalServices.slice(0, 3).map((srv, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[11px] p-1.5 rounded-lg bg-tealhealth-50/50 text-slate-700">
                        <span className="truncate max-w-[190px] font-medium flex items-center gap-1">
                          <CheckCircle2 size={11} className="text-emerald-600 shrink-0" />
                          {srv.name}
                        </span>
                        <span className="text-[10px] font-semibold text-tealhealth-800 bg-white px-1.5 py-0.2 rounded border border-tealhealth-100">
                          {srv.availability}
                        </span>
                      </div>
                    ))}
                    {fac.medicalServices.length > 3 && (
                      <p className="text-[10px] text-tealhealth-800 font-semibold text-center pt-1">
                        +{fac.medicalServices.length - 3} more medical services available
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">Code: {fac.id}</span>
                <span className="text-xs font-bold text-tealhealth-700 group-hover:text-tealhealth-800 flex items-center gap-1">
                  <span>View Services Catalogue</span>
                  <ArrowRight size={13} />
                </span>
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
                  <th className="py-3 px-4">Facility Name</th>
                  <th className="py-3 px-3">Type</th>
                  <th className="py-3 px-3">Village/Area</th>
                  <th className="py-3 px-2 text-center">Beds</th>
                  <th className="py-3 px-2 text-center">Doctors</th>
                  <th className="py-3 px-3">Key Medical Services</th>
                  <th className="py-3 px-3 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredFacilities.map((fac) => (
                  <tr
                    key={fac.id}
                    onClick={() => openFacilityModal(fac)}
                    className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      <div className="flex items-center gap-2">
                        <Building2 size={16} className="text-tealhealth-700 shrink-0" />
                        <div>
                          <span>{fac.name}</span>
                          <span className="block text-[10px] text-slate-400 font-normal">{fac.operationalHours}</span>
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
                      {fac.bedCapacity}
                    </td>
                    <td className="py-3.5 px-2 text-center font-semibold text-slate-800">
                      {fac.doctorCount}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="text-[11px] text-slate-600 truncate block max-w-xs font-medium">
                        {fac.medicalServices.slice(0, 2).map(s => s.name).join(', ')}
                        {fac.medicalServices.length > 2 && ` (+${fac.medicalServices.length - 2} more)`}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-center">
                      <StatusBadge status={fac.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openFacilityModal(fac);
                        }}
                        className="px-3 py-1 bg-tealhealth-50 hover:bg-tealhealth-100 text-tealhealth-800 rounded-lg font-semibold text-[11px] border border-tealhealth-200 transition-colors"
                      >
                        View Services
                      </button>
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
