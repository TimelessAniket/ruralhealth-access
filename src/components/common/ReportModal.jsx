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
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { 
  BULDHANA_KEY_FINDINGS, 
  BULDHANA_RECOMMENDATIONS, 
  BULDHANA_DISTRICT_METRICS 
} from '../../data/buldhanaData';

export const ReportModal = () => {
  const { reportModalOpen, setReportModalOpen, selectedDistrict, districtMetrics } = useApp();
  const [generating, setGenerating] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!reportModalOpen) return null;

  // Use districtMetrics from context with BULDHANA_DISTRICT_METRICS fallback
  const metrics = districtMetrics || BULDHANA_DISTRICT_METRICS;

  const handlePrint = () => {
    window.print();
  };

  const handleExportReport = () => {
    try {
      setGenerating(true);

      const escapeCsv = (val) => {
        const str = String(val ?? '');
        if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      };

      const rows = [];
      rows.push(['# Buldhana District Healthcare Accessibility Assessment Report']);
      rows.push(['# Official GIS Decision-Support Summary - Baseline Evaluation v0.3']);
      rows.push([`# Export Date: ${new Date().toISOString().split('T')[0]}`]);
      rows.push([]);

      // Section 1: District Baseline Metrics
      rows.push(['SECTION', 'PARAMETER', 'VALUE', 'UNIT_NOTE']);
      rows.push(['District Profile', 'Study Area', 'Buldhana District', 'Maharashtra']);
      rows.push(['District Profile', 'Total Rural Settlement Records', metrics.totalVillageRecords, 'records in Census directory']);
      rows.push(['District Profile', 'Villages with Usable Coordinates', metrics.villagesWithUsableCoordinates, 'modeled settlements']);
      rows.push(['District Profile', 'Villages Lacking Coordinates', metrics.villagesWithoutUsableCoordinates, 'excluded from spatial model']);
      rows.push(['District Profile', 'Total Rural Population Analyzed', metrics.totalPopulationAnalyzed, 'residents']);
      rows.push(['District Profile', 'Government Facility Inventory', metrics.totalFacilitiesInventory, 'total facilities in official directory']);
      rows.push(['District Profile', 'Facilities Modeled with Baseline Coordinates', metrics.totalFacilitiesModeled, 'facilities (60 pending verification)']);
      rows.push(['District Profile', 'Mean Core Accessibility Index (CAI)', metrics.averageCoreAccessibilityIndex.toFixed(2), 'scale 0-100']);
      rows.push(['District Profile', 'Median Core Accessibility Index (CAI)', metrics.medianCoreAccessibilityIndex.toFixed(2), 'scale 0-100']);
      rows.push(['District Profile', 'CAI 1st Quartile (Q1)', metrics.q1CoreAccessibilityIndex.toFixed(2), 'bottom 25% threshold']);
      rows.push(['District Profile', 'CAI 3rd Quartile (Q3)', metrics.q3CoreAccessibilityIndex.toFixed(2), 'top 25% threshold']);
      rows.push(['District Profile', 'Priority Screening Settlements (Q1)', metrics.priorityVillageCount, 'villages with CAI < 20.29']);
      rows.push(['District Profile', 'Mean Distance to Nearest Primary Facility (PHC)', metrics.averagePrimaryDistanceKm.toFixed(2), 'km (Haversine straight-line)']);
      rows.push(['District Profile', 'Mean Distance to Nearest Secondary Facility (RH/SDH)', metrics.averageSecondaryDistanceKm.toFixed(2), 'km (Haversine straight-line)']);
      rows.push(['District Profile', 'Mean Distance to Nearest Referral Hospital (DH)', metrics.averageReferralDistanceKm.toFixed(2), 'km (Haversine straight-line)']);
      rows.push(['District Profile', 'Average Road Connectivity Index', metrics.averageRoadConnectivityIndex.toFixed(2), 'scale 0-100 (contextual indicator)']);
      rows.push(['District Profile', 'Transit Distance Formulation', 'Haversine straight-line distance', 'Euclidean formulation']);
      rows.push(['District Profile', 'Travel Time Status', 'Not modeled', 'No vehicular speed profiles']);
      rows.push([]);

      // Section 2: Verified Geospatial Findings
      rows.push(['SECTION', 'FINDING_ID', 'TITLE', 'METRIC', 'IMPACT_ASSESSMENT', 'DESCRIPTION']);
      BULDHANA_KEY_FINDINGS.forEach(f => {
        rows.push([
          'Key Findings',
          f.id,
          f.title,
          f.metric,
          f.impact,
          f.description
        ]);
      });
      rows.push([]);

      // Section 3: Strategic Planning Recommendations
      rows.push(['SECTION', 'RECOMMENDATION_ID', 'TITLE', 'PRIORITY', 'TIMELINE', 'CATEGORY', 'DESCRIPTION']);
      BULDHANA_RECOMMENDATIONS.forEach(r => {
        rows.push([
          'Recommendations',
          r.id,
          r.title,
          r.priority,
          r.timeline,
          r.category,
          r.description
        ]);
      });
      rows.push([]);

      // Section 4: Baseline Limitations & Methodological Scope
      rows.push(['SECTION', 'LIMITATION_CATEGORY', 'STATEMENT']);
      rows.push(['Baseline Limitations', 'Facility Coordinate Coverage', 'Only 8 of the 68 official government facility records currently have verified baseline coordinates. 60 facilities remain in directory pending verification.']);
      rows.push(['Baseline Limitations', 'Village Coordinate Coverage', '27 village records lack usable centroid coordinates in the source dataset and are excluded from CAI calculation.']);
      rows.push(['Baseline Limitations', 'Distance Calculation', 'Current distances are calculated using the Haversine straight-line formulation; vector road-network distance is not yet modeled.']);
      rows.push(['Baseline Limitations', 'Travel Time Status', 'Road-network travel times and golden-hour durations are Not modeled in baseline release v0.3.']);
      rows.push(['Baseline Limitations', 'Clinical Scope & HMIS', 'HMIS indicators are contextual/subdistrict-level where applicable. Facility-level bed capacity, staffing, and clinical specialties are omitted in accordance with data integrity protocols.']);
      rows.push(['Baseline Limitations', 'Decision Support Nature', 'Priority rankings serve as planning screening indicators and do not constitute automated final facility-siting decisions.']);

      const csvContent = '\uFEFF' + rows.map(r => r.map(escapeCsv).join(',')).join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Buldhana_Healthcare_Accessibility_Report.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      setGenerating(false);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 4000);
    } catch (err) {
      console.error('Failed to export report CSV:', err);
      setGenerating(false);
    }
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
            <FileText size={20} className="text-tealhealth-400" />
            <div>
              <h3 className="text-sm font-bold text-white">District Healthcare Accessibility Assessment Report</h3>
              <p className="text-[11px] text-slate-400">Buldhana District Baseline Geospatial Evaluation (v0.3)</p>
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
              onClick={handleExportReport}
              disabled={generating}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-tealhealth-600 hover:bg-tealhealth-500 text-xs font-semibold text-white shadow-sm transition-colors"
            >
              {generating ? (
                <>
                  <span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                  <span>Generating CSV...</span>
                </>
              ) : downloaded ? (
                <>
                  <FileCheck size={14} className="text-white" />
                  <span>Report Downloaded!</span>
                </>
              ) : (
                <>
                  <Download size={14} />
                  <span>Export Report (CSV)</span>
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
                  Target Study Area: <strong>Buldhana District, Maharashtra</strong> | Baseline Evaluation: v0.3 Release (2026)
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
                <p className="text-xl font-bold text-slate-800">{metrics.villagesWithUsableCoordinates.toLocaleString()}</p>
                <p className="text-[10px] text-slate-500">1,417 analyzed ({metrics.villagesWithoutUsableCoordinates} excluded)</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Healthcare Facilities</span>
                <p className="text-xl font-bold text-tealhealth-800">{metrics.totalFacilitiesModeled} / {metrics.totalFacilitiesInventory}</p>
                <p className="text-[10px] text-slate-500">8 modeled • 68 in district inventory</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Mean Primary Distance</span>
                <p className="text-xl font-bold text-sky-800">{metrics.averagePrimaryDistanceKm.toFixed(1)} km</p>
                <p className="text-[10px] text-slate-500">Travel time: Not modeled</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Mean Core Access (CAI)</span>
                <p className="text-xl font-bold text-emerald-800">{metrics.averageCoreAccessibilityIndex.toFixed(1)} / 100</p>
                <p className="text-[10px] text-emerald-600 font-semibold">Median: {metrics.medianCoreAccessibilityIndex.toFixed(1)} (Q1: {metrics.q1CoreAccessibilityIndex.toFixed(1)})</p>
              </div>
            </div>

            {/* Comprehensive District Baseline Statistics Table */}
            <div className="mt-5 border border-slate-200 rounded-xl overflow-hidden text-xs">
              <div className="bg-slate-100/80 px-4 py-2 font-bold text-slate-700 uppercase tracking-wider text-[11px] border-b border-slate-200">
                District Baseline Spatial Profile & Key Parameters
              </div>
              <div className="divide-y divide-slate-100 bg-white">
                <div className="grid grid-cols-3 p-2.5">
                  <span className="text-slate-500 font-medium">Study Area & Scope</span>
                  <span className="col-span-2 font-semibold text-slate-900">Buldhana District, Maharashtra</span>
                </div>
                <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Total Rural Settlement Records</span>
                  <span className="col-span-2 font-semibold text-slate-900">{metrics.totalVillageRecords.toLocaleString()} villages ({metrics.villagesWithUsableCoordinates.toLocaleString()} modeled, {metrics.villagesWithoutUsableCoordinates} lacking coordinates)</span>
                </div>
                <div className="grid grid-cols-3 p-2.5">
                  <span className="text-slate-500 font-medium">Total Rural Population Analyzed</span>
                  <span className="col-span-2 font-semibold text-slate-900">{metrics.totalPopulationAnalyzed.toLocaleString()} residents</span>
                </div>
                <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Public Health Facility Inventory</span>
                  <span className="col-span-2 font-semibold text-slate-900">{metrics.totalFacilitiesInventory} total facilities (8 with verified baseline coordinates, 60 pending verification)</span>
                </div>
                <div className="grid grid-cols-3 p-2.5">
                  <span className="text-slate-500 font-medium">Core Accessibility Index (CAI)</span>
                  <span className="col-span-2 font-semibold text-slate-900">Mean: {metrics.averageCoreAccessibilityIndex.toFixed(2)} | Median: {metrics.medianCoreAccessibilityIndex.toFixed(2)} | Q1: {metrics.q1CoreAccessibilityIndex.toFixed(2)} | Q3: {metrics.q3CoreAccessibilityIndex.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Mean Multi-Tier Distances</span>
                  <span className="col-span-2 font-semibold text-slate-900">Primary: {metrics.averagePrimaryDistanceKm.toFixed(2)} km | Secondary: {metrics.averageSecondaryDistanceKm.toFixed(2)} km | Referral: {metrics.averageReferralDistanceKm.toFixed(2)} km</span>
                </div>
                <div className="grid grid-cols-3 p-2.5">
                  <span className="text-slate-500 font-medium">Road Connectivity Index</span>
                  <span className="col-span-2 font-semibold text-slate-900">{metrics.averageRoadConnectivityIndex.toFixed(2)} / 100 average road topological connectivity</span>
                </div>
                <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                  <span className="text-slate-500 font-medium">Transit Distance & Time Formulation</span>
                  <span className="col-span-2 font-semibold text-amber-900">Haversine straight-line distance; Travel time: Not modeled</span>
                </div>
              </div>
            </div>

          </div>

          {/* Spatial Key Findings */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-tealhealth-700" />
              Verified Geospatial Findings
            </h3>
            <div className="space-y-3">
              {BULDHANA_KEY_FINDINGS.map((f) => (
                <div key={f.id} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 text-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-slate-800">{f.title}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-tealhealth-800">
                      {f.metric}
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{f.description}</p>
                  <p className="text-[10px] text-slate-500 mt-1.5 font-medium">
                    <strong className="text-slate-700">Impact Assessment:</strong> {f.impact}
                  </p>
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
              {BULDHANA_RECOMMENDATIONS.map((r) => (
                <div key={r.id} className="p-3.5 rounded-lg border border-emerald-100 bg-emerald-50/30 text-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase text-tealhealth-800 bg-white border border-tealhealth-200 px-1.5 py-0.2 rounded">
                        {r.category}
                      </span>
                      <span className="font-bold text-emerald-950">{r.title}</span>
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      Priority: {r.priority} ({r.timeline})
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{r.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Baseline Limitations & Methodological Scope */}
          <div className="p-5 bg-amber-50/60 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-amber-900">
              <ShieldAlert size={16} className="text-amber-700" />
              <span>Baseline Modeling Limitations & Analytical Boundaries</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-[11px] text-amber-900/90 leading-relaxed">
              <li><strong>Facility Coordinate Coverage:</strong> Only <strong>8 of the 68 official government facility records</strong> in the district inventory currently have verified facility-level coordinates included in the baseline model. The remaining 60 facilities (Sub-Centres, CHCs) are recorded in the directory but excluded from spatial scoring pending coordinate validation.</li>
              <li><strong>Village Coordinate Coverage:</strong> <strong>27 village records</strong> are excluded from CAI calculation because usable geographic coordinates are unavailable in the source Survey of India dataset.</li>
              <li><strong>Distance Metric:</strong> Current baseline distances are calculated using the <strong>Haversine straight-line (Euclidean) formulation</strong>.</li>
              <li><strong>Transit Modeling:</strong> Road-network travel distance and travel time are <strong>Not modeled</strong> in baseline release v0.3.</li>
              <li><strong>Clinical Scope & HMIS:</strong> HMIS indicators are contextual/subdistrict-level rather than facility-specific where applicable. Clinical parameters (bed capacity, staffing counts) are omitted from the baseline dataset in accordance with data integrity protocols.</li>
            </ul>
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
