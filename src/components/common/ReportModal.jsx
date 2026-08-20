import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  FileCheck, 
  Building2, 
  MapPin, 
  Sparkles, 
  Calendar, 
  GraduationCap, 
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KEY_FINDINGS, RECOMMENDATIONS } from '../../data/analyticsData';

export const ReportModal = () => {
  const { reportModalOpen, setReportModalOpen, selectedDistrict, districtMetrics, villages, facilities } = useApp();
  const [generating, setGenerating] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!reportModalOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleSimulateDownload = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 4000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8"
      >
        {/* Header Actions */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap size={20} className="text-emerald-400" />
            <div>
              <h3 className="text-sm font-bold text-white">Academic Project Evaluation Report</h3>
              <p className="text-[11px] text-slate-400">Rural Healthcare Accessibility Geospatial Assessment</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 transition-colors"
            >
              <Printer size={14} />
              <span>Print Preview</span>
            </button>
            <button
              onClick={handleSimulateDownload}
              disabled={generating}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-tealhealth-600 hover:bg-tealhealth-500 text-xs font-semibold text-white shadow-sm transition-colors"
            >
              {generating ? (
                <>
                  <span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                  <span>Compiling PDF...</span>
                </>
              ) : downloaded ? (
                <>
                  <FileCheck size={14} className="text-white" />
                  <span>Report Downloaded!</span>
                </>
              ) : (
                <>
                  <Download size={14} />
                  <span>Export Report (PDF)</span>
                </>
              )}
            </button>
            <button
              onClick={() => setReportModalOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Report Document Area */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6 bg-slate-50/50 print:p-0 print:bg-white text-slate-800 font-sans">
          
          {/* Cover & Title Block */}
          <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm print:border-none print:shadow-none">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-tealhealth-800 bg-tealhealth-50 border border-tealhealth-200 px-2.5 py-1 rounded">
                  Official GIS Decision-Support Summary
                </span>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                  Geospatial Analysis of Public Healthcare Accessibility in Rural Communities
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Target Study Area: <strong>{selectedDistrict}</strong> | Evaluation Period: 2026 Academic Year
                </p>
              </div>
              <div className="text-right text-xs text-slate-400">
                <p className="font-semibold text-slate-700">RuralHealth Access</p>
                <p className="text-[11px]">Date: August 2026</p>
              </div>
            </div>

            {/* Executive Summary Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Rural Villages</span>
                <p className="text-xl font-bold text-slate-800">{districtMetrics.totalRuralAreas}</p>
                <p className="text-[10px] text-slate-500">Studied Settlements</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Healthcare Facilities</span>
                <p className="text-xl font-bold text-tealhealth-800">{districtMetrics.totalFacilities}</p>
                <p className="text-[10px] text-slate-500">CHCs, PHCs & Sub-Centres</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Mean Facility Distance</span>
                <p className="text-xl font-bold text-sky-800">{districtMetrics.averageDistanceKm} km</p>
                <p className="text-[10px] text-slate-500">~19.8 min travel time</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Overall Access Index</span>
                <p className="text-xl font-bold text-emerald-800">{districtMetrics.overallAccessibilityPercent}%</p>
                <p className="text-[10px] text-emerald-600 font-semibold">Good Overall Standard</p>
              </div>
            </div>
          </div>

          {/* Spatial Key Findings */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-tealhealth-700" />
              Key Geospatial Findings
            </h3>
            <div className="space-y-3">
              {KEY_FINDINGS.map((f, i) => (
                <div key={i} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-800">{f.title}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border text-slate-700">
                      {f.metric}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Planning Recommendations */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-700" />
              Strategic Planning & Policy Recommendations
            </h3>
            <div className="space-y-3">
              {RECOMMENDATIONS.map((r, i) => (
                <div key={i} className="p-3.5 rounded-lg border border-emerald-100 bg-emerald-50/30 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-emerald-950">{r.title}</span>
                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      {r.priority} ({r.timeline})
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{r.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Statement */}
          <div className="p-4 bg-slate-100 rounded-xl text-center text-[11px] text-slate-500">
            <p className="font-semibold text-slate-700">College Engineering Project Demonstration</p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Notice: All coordinates, demographic figures, and healthcare metrics represent sample data generated for academic presentation.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex justify-end gap-2">
          <button
            onClick={() => setReportModalOpen(false)}
            className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
