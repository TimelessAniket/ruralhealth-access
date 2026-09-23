import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  MapPin, 
  Ambulance, 
  ShieldCheck, 
  Compass, 
  ExternalLink,
  Layers,
  Info,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, FacilityTypeBadge } from './StatusBadge';

export const FacilityDetailModal = () => {
  const { facilityModalData, closeFacilityModal, setCurrentTab } = useApp();
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'provenance'

  if (!facilityModalData) return null;

  const facility = facilityModalData;

  const latFormatted = typeof facility.lat === 'number' ? facility.lat.toFixed(5) : (facility.lat || 'N/A');
  const lngFormatted = typeof facility.lng === 'number' ? facility.lng.toFixed(5) : (facility.lng || 'N/A');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-tealhealth-900 via-tealhealth-800 to-tealhealth-700 text-white p-6 relative">
          <button
            onClick={closeFacilityModal}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            <FacilityTypeBadge type={facility.type} />
            <StatusBadge status={facility.status} size="sm" />
            {facility.analysisReady && (
              <span className="text-xs bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 px-2.5 py-0.5 rounded-md font-medium">
                Analysis Ready
              </span>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Building2 size={24} className="text-tealhealth-200 shrink-0" />
            <span>{facility.name}</span>
          </h2>

          <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 mt-3 text-xs text-tealhealth-100/90">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-tealhealth-300 shrink-0" />
              Taluka / Area: <strong className="text-white">{facility.villageArea || 'Not specified'}</strong>
            </span>
            <span className="text-tealhealth-400 hidden sm:inline">•</span>
            <span>Short Type: <strong className="text-white">{facility.shortType || 'Public'}</strong></span>
            <span className="text-tealhealth-400 hidden sm:inline">•</span>
            <span className="font-mono text-tealhealth-200">ID: {facility.id}</span>
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 bg-slate-50 border-b border-slate-200 divide-x divide-slate-200 text-center py-3">
          <div className="px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Govt Ambulances</p>
            <p className="text-lg font-bold text-tealhealth-800 mt-0.5 flex items-center justify-center gap-1">
              <Ambulance size={16} className="text-tealhealth-700" />
              {facility.governmentAmbulances ?? 0}
            </p>
          </div>
          <div className="px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">108 MEMS Fleet</p>
            <p className="text-lg font-bold text-emerald-700 mt-0.5 flex items-center justify-center gap-1">
              <Ambulance size={16} className="text-emerald-600" />
              {facility.mems108Ambulances ?? 0}
            </p>
          </div>
          <div className="px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Coordinate Level</p>
            <p className="text-xs font-bold text-slate-800 mt-1 font-mono">
              {facility.coordinateStatus || 'Baseline'}
            </p>
          </div>
          <div className="px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Confidence</p>
            <p className="text-xs font-bold text-emerald-700 mt-1 flex items-center justify-center gap-1 capitalize">
              <ShieldCheck size={14} />
              {facility.coordinateConfidence || 'Verified'}
            </p>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="flex border-b border-slate-200 px-6 bg-white">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'border-tealhealth-700 text-tealhealth-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Building2 size={16} />
            Facility Specifications & Logistics
          </button>
          <button
            onClick={() => setActiveTab('provenance')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'provenance'
                ? 'border-tealhealth-700 text-tealhealth-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Compass size={16} />
            Geospatial Provenance & Verification
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[50vh] overflow-y-auto bg-white space-y-4">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              
              {/* Core Facility Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Facility Classification</span>
                  <p className="font-bold text-slate-800 mt-1 text-sm">{facility.type}</p>
                  <span className="text-[11px] text-slate-500">Short Code: {facility.shortType || 'N/A'}</span>
                </div>

                <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Taluka / Operational Area</span>
                  <p className="font-bold text-slate-800 mt-1 text-sm">{facility.villageArea || 'Not specified'}</p>
                  <span className="text-[11px] text-slate-500">District: Buldhana</span>
                </div>

                <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Baseline Modeling Status</span>
                  <p className="font-bold text-tealhealth-800 mt-1 text-sm">{facility.status}</p>
                  <span className="text-[11px] text-slate-500">
                    {facility.analysisReady ? 'Active in spatial model (1 of 8 modeled)' : 'Excluded from model'}
                  </span>
                </div>

                <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Registry Identifier</span>
                  <p className="font-mono font-bold text-slate-800 mt-1 text-sm">{facility.id}</p>
                  <span className="text-[11px] text-slate-500">Official district directory entry</span>
                </div>
              </div>

              {/* Ambulance Fleet Details */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Ambulance size={15} className="text-tealhealth-700" />
                  <span>Ambulance Logistics & Emergency Fleet</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-slate-800 block">Government Ambulances</span>
                      <span className="text-[11px] text-slate-500">Department of Health & Family Welfare</span>
                    </div>
                    <span className="text-xl font-black text-tealhealth-800 font-mono">
                      {facility.governmentAmbulances ?? 0}
                    </span>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-slate-800 block">MEMS 108 Emergency Units</span>
                      <span className="text-[11px] text-slate-500">Maharashtra Emergency Medical Services</span>
                    </div>
                    <span className="text-xl font-black text-emerald-700 font-mono">
                      {facility.mems108Ambulances ?? 0}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clinical Attributes Policy Disclaimer */}
              <div className="p-3.5 bg-slate-50/80 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <Info size={16} className="text-slate-400 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  Clinical operational metrics (such as inpatient bed quotas, doctor and nursing staffing counts, specialized clinical procedures, operating hours, and contact phone numbers) are not recorded in the baseline district inventory and are omitted in accordance with data integrity guidelines.
                </p>
              </div>

            </div>
          )}

          {activeTab === 'provenance' && (
            <div className="space-y-4">
              
              {/* Coordinates Overview */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Baseline Facility Coordinates
                </span>
                <p className="font-mono text-base font-bold text-slate-900">
                  {latFormatted}° N, {lngFormatted}° E
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Baseline facility-level coordinate verified from official government portal records.
                </p>
              </div>

              {/* Provenance Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Coordinate Status</span>
                  <p className="font-mono font-semibold text-slate-800 mt-1">
                    {facility.coordinateStatus || 'Baseline'}
                  </p>
                  <span className="text-[10px] text-slate-400">Position granularity</span>
                </div>

                <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Confidence Level</span>
                  <p className="font-semibold text-emerald-700 mt-1 capitalize flex items-center gap-1">
                    <ShieldCheck size={14} />
                    {facility.coordinateConfidence || 'Verified'}
                  </p>
                  <span className="text-[10px] text-slate-400">Accuracy classification</span>
                </div>

                <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Analysis Ready</span>
                  <p className="font-semibold text-slate-800 mt-1 flex items-center gap-1">
                    <CheckCircle2 size={14} className="text-tealhealth-700" />
                    {facility.analysisReady ? 'Verified' : 'Pending'}
                  </p>
                  <span className="text-[10px] text-slate-400">Baseline inclusion</span>
                </div>
              </div>

              {/* Provenance Source */}
              <div className="p-3.5 border border-slate-200 rounded-xl text-xs space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Coordinate Provenance Source</span>
                <p className="font-medium text-slate-800 text-xs">
                  {facility.coordinateSource || 'Government portal record'}
                </p>
              </div>

              {/* External Verification Links */}
              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Official Verification Links
                </span>

                {facility.officialSourceUrl && (
                  <a
                    href={facility.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full p-3 bg-white hover:bg-slate-50 text-slate-800 rounded-xl border border-slate-200 font-semibold text-xs flex items-center justify-between transition-colors shadow-xs"
                  >
                    <span className="flex items-center gap-2">
                      <ExternalLink size={14} className="text-tealhealth-700" />
                      <span>Official Government Facility Registry</span>
                    </span>
                    <span className="text-[11px] text-tealhealth-700 font-bold">Open Registry →</span>
                  </a>
                )}

                {facility.coordinateSourceUrl && (
                  <a
                    href={facility.coordinateSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full p-3 bg-white hover:bg-slate-50 text-slate-800 rounded-xl border border-slate-200 font-semibold text-xs flex items-center justify-between transition-colors shadow-xs"
                  >
                    <span className="flex items-center gap-2">
                      <ExternalLink size={14} className="text-emerald-700" />
                      <span>Coordinate Verification Source</span>
                    </span>
                    <span className="text-[11px] text-emerald-700 font-bold">View Source →</span>
                  </a>
                )}

                {!facility.officialSourceUrl && !facility.coordinateSourceUrl && (
                  <p className="text-xs text-slate-400 italic">
                    No external URLs attached to this facility record.
                  </p>
                )}
              </div>

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <span className="text-[11px] text-slate-500 font-mono">
            ID: <code className="text-slate-700 font-semibold">{facility.id}</code>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                closeFacilityModal();
                setCurrentTab('map', facility.id, 'facility');
              }}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-tealhealth-700 hover:bg-tealhealth-800 text-white shadow-sm transition-colors"
            >
              Locate on GIS Map →
            </button>
            <button
              onClick={closeFacilityModal}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
