import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  Stethoscope, 
  Clock, 
  Bed, 
  Users, 
  Phone, 
  MapPin, 
  CheckCircle, 
  Ambulance, 
  ShieldCheck, 
  Activity,
  Layers,
  Sparkles,
  Award,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, FacilityTypeBadge } from './StatusBadge';

export const FacilityDetailModal = () => {
  const { facilityModalData, closeFacilityModal, setCurrentTab } = useApp();
  const [activeTab, setActiveTab] = useState('services'); // 'services' | 'infrastructure' | 'catchment'

  if (!facilityModalData) return null;

  const facility = facilityModalData;

  // Group medical services by category
  const servicesByCategory = facility.medicalServices.reduce((acc, curr) => {
    acc[curr.category] = acc[curr.category] || [];
    acc[curr.category].push(curr);
    return acc;
  }, {});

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
            <span className="text-xs bg-white/15 px-2.5 py-0.5 rounded-md text-tealhealth-100 font-medium">
              {facility.tierLevel}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Building2 size={24} className="text-tealhealth-200 shrink-0" />
            <span>{facility.name}</span>
          </h2>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-3 text-xs text-tealhealth-100/90">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-tealhealth-300" />
              Area: <strong className="text-white">{facility.villageArea}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-tealhealth-300" />
              Hours: <strong className="text-white">{facility.operationalHours}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Phone size={14} className="text-tealhealth-300" />
              {facility.contactPhone}
            </span>
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 bg-slate-50 border-b border-slate-200 divide-x divide-slate-200 text-center py-3">
          <div className="px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Bed Capacity</p>
            <p className="text-lg font-bold text-slate-800 mt-0.5 flex items-center justify-center gap-1">
              <Bed size={16} className="text-tealhealth-700" />
              {facility.bedCapacity} Beds
            </p>
          </div>
          <div className="px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Medical Doctors</p>
            <p className="text-lg font-bold text-slate-800 mt-0.5 flex items-center justify-center gap-1">
              <Stethoscope size={16} className="text-tealhealth-700" />
              {facility.doctorCount} Doctors
            </p>
          </div>
          <div className="px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Nursing / Staff</p>
            <p className="text-lg font-bold text-slate-800 mt-0.5 flex items-center justify-center gap-1">
              <Users size={16} className="text-tealhealth-700" />
              {facility.nurseStaffCount} Staff
            </p>
          </div>
          <div className="px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Ambulance Link</p>
            <p className="text-lg font-bold text-slate-800 mt-0.5 flex items-center justify-center gap-1">
              <Ambulance size={16} className={facility.ambulanceAvailable ? "text-emerald-600" : "text-slate-400"} />
              {facility.ambulanceAvailable ? "108 Active" : "On Call"}
            </p>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="flex border-b border-slate-200 px-6 bg-white">
          <button
            onClick={() => setActiveTab('services')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'services'
                ? 'border-tealhealth-700 text-tealhealth-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Activity size={16} />
            Medical Services Offered ({facility.medicalServices.length})
          </button>
          <button
            onClick={() => setActiveTab('infrastructure')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'infrastructure'
                ? 'border-tealhealth-700 text-tealhealth-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers size={16} />
            Facility Specifications
          </button>
          <button
            onClick={() => setActiveTab('catchment')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'catchment'
                ? 'border-tealhealth-700 text-tealhealth-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MapPin size={16} />
            Catchment Coverage ({facility.coverageVillages.length} Villages)
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[50vh] overflow-y-auto bg-white">
          {activeTab === 'services' && (
            <div className="space-y-5">
              <div className="bg-tealhealth-50/60 p-3.5 rounded-xl border border-tealhealth-200/70 text-xs text-tealhealth-900 flex items-start gap-2.5">
                <Sparkles size={18} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Comprehensive Medical Services Portfolio</p>
                  <p className="text-tealhealth-800 text-[11px] mt-0.5">
                    Below is the verified catalogue of public healthcare and clinical interventions operational at {facility.name}.
                  </p>
                </div>
              </div>

              {Object.entries(servicesByCategory).map(([category, items]) => (
                <div key={category} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-slate-100/80 px-4 py-2 border-b border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 tracking-wide uppercase">{category}</span>
                    <span className="text-[10px] font-semibold bg-white text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                      {items.length} {items.length === 1 ? 'Service' : 'Services'}
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {items.map((srv, idx) => (
                      <div key={idx} className="p-3 hover:bg-slate-50 flex items-start justify-between gap-3 text-xs">
                        <div className="flex items-start gap-2">
                          <CheckCircle size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-slate-800">{srv.name}</p>
                          </div>
                        </div>
                        <span className="shrink-0 text-[11px] font-medium text-tealhealth-700 bg-tealhealth-50 px-2 py-0.5 rounded border border-tealhealth-200">
                          {srv.availability}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'infrastructure' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Overview & Summary</h4>
                <p className="text-xs text-slate-700 leading-relaxed">{facility.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 border border-slate-200 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Tier Classification</span>
                  <p className="font-semibold text-slate-800 mt-1">{facility.tierLevel}</p>
                </div>
                <div className="p-3.5 border border-slate-200 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Average Daily Patient Inflow</span>
                  <p className="font-semibold text-slate-800 mt-1">~{facility.averageDailyFootfall} Outpatients / Day</p>
                </div>
                <div className="p-3.5 border border-slate-200 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Year Established</span>
                  <p className="font-semibold text-slate-800 mt-1">{facility.establishedYear}</p>
                </div>
                <div className="p-3.5 border border-slate-200 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Accessibility Rating</span>
                  <p className="font-semibold text-slate-800 mt-1">{facility.accessibilityScore}/100 ({facility.status})</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'catchment' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                This facility acts as the primary or secondary public healthcare service provider for the following rural settlements:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {facility.coverageVillages.map((vlg, i) => (
                  <div key={i} className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 flex items-center gap-2">
                      <MapPin size={14} className="text-tealhealth-700" />
                      {vlg}
                    </span>
                    <span className="text-[10px] text-tealhealth-800 font-medium bg-tealhealth-100 px-2 py-0.5 rounded">
                      In Catchment
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <span className="text-[11px] text-slate-500">
            GIS Facility Code: <code className="text-slate-700 font-mono font-semibold">{facility.id}</code>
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
