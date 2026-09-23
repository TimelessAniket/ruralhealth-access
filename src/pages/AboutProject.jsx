import React from 'react';
import { 
  MapPin, 
  Compass, 
  Building2, 
  Activity, 
  FileText, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  Stethoscope, 
  HeartHandshake, 
  Target, 
  ShieldCheck, 
  AlertCircle,
  AlertTriangle,
  Info,
  Cpu,
  BarChart3,
  Network,
  Calculator
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BULDHANA_DISTRICT_METRICS } from '../data/buldhanaData';

export const AboutProject = () => {
  const { setCurrentTab, setReportModalOpen, districtMetrics } = useApp();
  const metrics = districtMetrics || BULDHANA_DISTRICT_METRICS;

  const methodologySteps = [
    {
      num: "01",
      title: "Village Population & Geodata Ingestion",
      desc: `Ingesting Census population and household records for ${metrics.totalVillageRecords.toLocaleString()} villages, validating ${metrics.villagesWithUsableCoordinates.toLocaleString()} settlements with usable geographic centroid coordinates.`
    },
    {
      num: "02",
      title: "Public Healthcare Inventory Cataloguing",
      desc: `Auditing the district registry of ${metrics.totalFacilitiesInventory} government healthcare facilities, with baseline facility-level coordinates established for ${metrics.totalFacilitiesModeled} key public institutions.`
    },
    {
      num: "03",
      title: "Multi-Tier Geodesic Distance Matrix",
      desc: "Computing straight-line Haversine distances from each village centroid to the nearest Primary Health Center (d_P) and Secondary/Referral Hospital (d_S)."
    },
    {
      num: "04",
      title: "Accessibility Scoring (P_i & S_i)",
      desc: `Evaluating primary accessibility using R_P = ${metrics.rpPrimaryKm} km distance decay and secondary accessibility using R_S = ${metrics.rsSecondaryKm} km distance decay.`
    },
    {
      num: "05",
      title: "Core Accessibility Index (CAI)",
      desc: "Calculating the geometric mean index CAI_i = 100 × √(P_i × S_i) to quantify multi-tier access on a standardized 0–100 scale."
    },
    {
      num: "06",
      title: "Population-Weighted Deficit Screening",
      desc: `Deriving PWAD_i = Pop_i × (1 - CAI_i / 100) to prioritize high-deficit settlements (bottom quartile: ${metrics.priorityVillageCount} villages) for planning support.`
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Project Title Hero Banner */}
      <div className="bg-gradient-to-r from-tealhealth-900 via-tealhealth-800 to-tealhealth-700 text-white p-6 sm:p-8 rounded-2xl shadow-card relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-white/15 backdrop-blur text-tealhealth-100 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
              <MapPin size={14} />
              Buldhana District, Maharashtra
            </span>
            <span className="bg-emerald-400/20 text-emerald-300 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-emerald-400/30">
              Spatial Decision-Support System
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white leading-tight">
            AI-Assisted Decision Support System for Optimal Rural Healthcare Facility Planning Using Geospatial Analytics and Multi-Factor Accessibility Modeling
          </h1>

          <p className="text-xs sm:text-sm text-tealhealth-100 mt-2.5 leading-relaxed">
            <strong>Platform: RuralHealth Access</strong> — A quantitative geospatial decision-support platform designed to evaluate spatial accessibility barriers, compute multi-tier access scores, and screen high-deficit rural settlements across 1,417 villages in Buldhana District.
          </p>

          <div className="flex flex-wrap gap-3 mt-5">
            <button
              onClick={() => setCurrentTab('dashboard')}
              className="px-4 py-2 bg-white text-tealhealth-900 font-bold rounded-xl text-xs shadow-md hover:bg-slate-100 transition-colors"
            >
              Launch Dashboard →
            </button>
            <button
              onClick={() => setReportModalOpen(true)}
              className="px-4 py-2 bg-tealhealth-600/80 hover:bg-tealhealth-600 text-white font-semibold rounded-xl text-xs border border-white/20 transition-colors"
            >
              Generate District Report
            </button>
          </div>
        </div>

        {/* Decorative Watermark */}
        <HeartHandshake 
          size={240} 
          className="absolute -bottom-10 -right-10 text-white/5 pointer-events-none stroke-1" 
        />
      </div>

      {/* 2 Column: Project Objective & Problem Statement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Project Objective */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-xl bg-tealhealth-50 text-tealhealth-700 border border-tealhealth-200">
                <Target size={20} />
              </div>
              <h2 className="text-base font-bold text-slate-900">Project Objectives</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The project evaluates physical accessibility to public healthcare infrastructure across rural settlements using geospatial distance modeling. The core objectives are:
            </p>
            <ul className="mt-3 space-y-2 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <span><strong>Georeference Rural Settlements:</strong> Map {metrics.villagesWithUsableCoordinates.toLocaleString()} rural villages with official demographic attributes (population and households).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <span><strong>Catalogue Public Health Infrastructure:</strong> Maintain the official registry of {metrics.totalFacilitiesInventory} government facilities and model baseline coordinates for key institutions.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <span><strong>Quantify Multi-Tier Proximity:</strong> Compute geodesic Haversine distance matrices for primary tier (PHC) and secondary/referral tier (RH/SDH/DH) access.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <span><strong>Screen Priority Access Deficits:</strong> Identify underserved village clusters using the Core Accessibility Index (CAI) and Population-Weighted Accessibility Deficit (PWAD).</span>
              </li>
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-tealhealth-800 font-semibold">
            Scope: A quantitative spatial screening and decision-support tool to assist district health planners.
          </div>
        </div>

        {/* Problem Statement */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
                <AlertCircle size={20} />
              </div>
              <h2 className="text-base font-bold text-slate-900">Rural Accessibility Challenges</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Rural communities face significant geographic hurdles in accessing tiered public healthcare services:
            </p>
            <ul className="mt-3 space-y-2 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                <span><strong>Broad Geographic Dispersal:</strong> Over 1,400 rural habitations spread across 9,600+ km² create substantial transit distances to referral centers.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                <span><strong>Tiered Distance Friction:</strong> Villages average {metrics.averagePrimaryDistanceKm} km to primary centers and {metrics.averageSecondaryDistanceKm} km to secondary facilities.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                <span><strong>Clustering of High Deficits:</strong> The bottom quartile ({metrics.priorityVillageCount} settlements) experiences compounded primary and secondary isolation (CAI &lt; 20.29).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                <span><strong>Need for Evidence-Based Planning:</strong> Infrastructure investments require spatial screening metrics rather than uniform per-capita allocations.</span>
              </li>
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-rose-700 font-semibold">
            Role: Providing objective spatial deficit metrics to inform district resource prioritization.
          </div>
        </div>

      </div>

      {/* Visual Methodology Flowchart */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-card">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2.5 py-0.5 rounded-full border border-tealhealth-200">
            GIS Analytical Framework
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Baseline Analytical Pipeline
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            End-to-end data processing workflow from official village demographics and facility coordinates to spatial priority screening.
          </p>
        </div>

        {/* 6 Step Flow Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative">
          {methodologySteps.map((step, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-tealhealth-300 hover:shadow-card transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-tealhealth-700 font-mono bg-tealhealth-100 px-2 py-0.5 rounded">
                    STEP {step.num}
                  </span>
                  {idx < methodologySteps.length - 1 && (
                    <span className="text-[11px] text-slate-400 group-hover:text-tealhealth-600 transition-colors hidden lg:block">
                      Next →
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-tealhealth-900 transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2 Column: Mathematical Formulation & AI Decision Support Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Core Accessibility Index Formulation */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Calculator size={18} className="text-tealhealth-700" />
            <h2 className="text-base font-bold text-slate-900">Accessibility Index Formulation</h2>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            The Core Accessibility Index (CAI) integrates proximity to both primary and secondary healthcare tiers using non-linear distance decay functions:
          </p>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="font-bold text-slate-800">1. Primary Tier Accessibility (P_i)</p>
              <code className="text-[11px] font-mono text-tealhealth-800 block mt-1">P_i = R_P / (R_P + d_P(i))</code>
              <p className="mt-1 text-slate-600 text-[11px]">Where d_P(i) is Haversine distance to the nearest Primary Health Center and R_P = {metrics.rpPrimaryKm} km.</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="font-bold text-slate-800">2. Secondary Tier Accessibility (S_i)</p>
              <code className="text-[11px] font-mono text-tealhealth-800 block mt-1">S_i = R_S / (R_S + d_S(i))</code>
              <p className="mt-1 text-slate-600 text-[11px]">Where d_S(i) is distance to the nearest Secondary/Referral hospital and R_S = {metrics.rsSecondaryKm} km.</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="font-bold text-slate-800">3. Core Accessibility Index & Population Deficit</p>
              <code className="text-[11px] font-mono text-tealhealth-800 block mt-1">CAI_i = 100 × √(P_i × S_i)</code>
              <code className="text-[11px] font-mono text-tealhealth-800 block mt-0.5">PWAD_i = Population_i × (1 - CAI_i / 100)</code>
              <p className="mt-1 text-slate-600 text-[11px]">Combines geometric balance between primary and referral tiers, weighted by resident population.</p>
            </div>
          </div>

          <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200/70 text-[11px] text-amber-800 flex items-start gap-2">
            <Info size={14} className="shrink-0 text-amber-600 mt-0.5" />
            <span>Road connectivity is utilized as a contextual indicator and is not part of the baseline mathematical formula.</span>
          </div>
        </div>

        {/* AI Decision Support Architecture */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Cpu size={18} className="text-tealhealth-700" />
            <h2 className="text-base font-bold text-slate-900">Decision-Support Role & AI Architecture</h2>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            The platform is structured as an analytical decision-support tool designed to provide objective spatial screening for healthcare administrators:
          </p>

          <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
            <div className="p-3 bg-tealhealth-50/50 rounded-xl border border-tealhealth-100">
              <p className="font-bold text-tealhealth-950">Spatial Decision Support vs. Automated Decision-Making</p>
              <p className="mt-0.5 text-slate-700">The system provides quantitative screening to prioritize areas with pronounced access deficits. It does not replace administrative planning or execute final automated facility-siting decisions.</p>
            </div>

            <div className="p-3 bg-tealhealth-50/50 rounded-xl border border-tealhealth-100">
              <p className="font-bold text-tealhealth-950">Planned AI / Machine Learning Enhancements</p>
              <p className="mt-0.5 text-slate-700">The overall project design outlines an AI-assisted decision layer incorporating predictive machine learning (such as Random Forest regression and spatial optimization) to evaluate future demographic trends and facility scenarios. In the current web application, the deterministic GIS spatial calculation pipeline is operational.</p>
            </div>

            <div className="p-3 bg-tealhealth-50/50 rounded-xl border border-tealhealth-100">
              <p className="font-bold text-tealhealth-950">Baseline Statistical Distribution</p>
              <p className="mt-0.5 text-slate-700">Mean CAI: {metrics.meanCAI} | Median: {metrics.medianCAI} | Q1: {metrics.q1CAI} | Q3: {metrics.q3CAI}. Villages falling in the first quartile (CAI &lt; {metrics.q1CAI}) represent the primary screening focus.</p>
            </div>
          </div>
        </div>

      </div>

      {/* Baseline Limitations & Implementation Status */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">Baseline Implementation Scope & Data Limitations</h2>
            <p className="text-xs text-slate-500">Documented constraints and methodological boundaries of the current spatial baseline.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-slate-600">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <p className="font-bold text-slate-800 mb-1">1. Facility Modeling Scope</p>
            <p className="leading-relaxed">The official district registry contains {metrics.totalFacilitiesInventory} government facilities; the current baseline models {metrics.totalFacilitiesModeled} facilities with verified facility-level coordinates.</p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <p className="font-bold text-slate-800 mb-1">2. Village Coordinate Coverage</p>
            <p className="leading-relaxed">Of {metrics.totalVillageRecords.toLocaleString()} official village records, {metrics.villagesWithUsableCoordinates.toLocaleString()} villages have usable centroid coordinates. {metrics.villagesWithoutUsableCoordinates} village records without usable coordinates are excluded from CAI calculation.</p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <p className="font-bold text-slate-800 mb-1">3. Distance Metric</p>
            <p className="leading-relaxed">Distances are calculated as straight-line geodesic (Haversine) distances. Road-network distance is not yet modeled in the current baseline.</p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <p className="font-bold text-slate-800 mb-1">4. Travel Time Status</p>
            <p className="leading-relaxed">Travel times, vehicular speed profiles, and golden-hour transit durations are not modeled in the current baseline calculation.</p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <p className="font-bold text-slate-800 mb-1">5. Clinical Attributes</p>
            <p className="leading-relaxed">Clinical attributes such as bed capacity, doctor counts, nursing staff, and specialized medical services are not included in the current baseline schema.</p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <p className="font-bold text-slate-800 mb-1">6. HMIS & Contextual Information</p>
            <p className="leading-relaxed">HMIS indicators are contextual or subdistrict-level where applicable rather than a facility-specific clinical capability dataset.</p>
          </div>
        </div>

        <div className="mt-4 p-3 bg-amber-50/60 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
          <strong>Decision-Support Notice:</strong> The priority rankings and accessibility indices generated by this platform highlight high-deficit settlements for health administration review and do not constitute an automated final facility-placement decision.
        </div>
      </div>

      {/* Project Implementation & Data Provenance Notice */}
      <div className="p-4 bg-slate-100 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
        <p className="font-bold text-slate-700">Project Implementation & Data Provenance</p>
        <p className="text-[11px] mt-0.5">
          This system implements the spatial accessibility model for Buldhana District, Maharashtra, combining official government healthcare registries with Census village demographic records. Developed as an AI-assisted decision-support platform for public healthcare accessibility research.
        </p>
      </div>

    </div>
  );
};
