import React from 'react';
import { 
  GraduationCap, 
  MapPin, 
  Compass, 
  Building2, 
  Activity, 
  FileText, 
  CheckCircle2, 
  ArrowDown, 
  Layers, 
  Sparkles, 
  Stethoscope, 
  HeartHandshake, 
  Target, 
  ShieldCheck, 
  AlertCircle 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutProject = () => {
  const { setCurrentTab, setReportModalOpen } = useApp();

  const methodologySteps = [
    {
      num: "01",
      title: "Rural Areas & Settlement Mapping",
      desc: "Geo-referencing 24 rural settlements, tribal hamlets, and census population clusters."
    },
    {
      num: "02",
      title: "Healthcare Facility Locations",
      desc: "Spatial cataloguing of 18 public health centers (CHCs, PHCs, RHCs, Sub-Centres) with bed counts and medical services."
    },
    {
      num: "03",
      title: "Distance & Travel Impedance Analysis",
      desc: "Computing Euclidean buffers, road network distance, terrain friction coefficients, and seasonal transit delays."
    },
    {
      num: "04",
      title: "Composite Accessibility Scoring",
      desc: "Formulating multi-criteria weighted indices (0-100) based on proximity, road quality, and facility clinical service capabilities."
    },
    {
      num: "05",
      title: "Identification of Underserved Clusters",
      desc: "Pinpointing remote settlements beyond standard 8 km distance or 30 min golden hour thresholds."
    },
    {
      num: "06",
      title: "Strategic Planning Insights & MMUs",
      desc: "Delivering evidence-based policy recommendations for Mobile Medical Units, road culverts, and tele-consultation nodes."
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* College Project Title Hero Banner */}
      <div className="bg-gradient-to-r from-tealhealth-900 via-tealhealth-800 to-tealhealth-700 text-white p-6 sm:p-8 rounded-2xl shadow-card relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-white/15 backdrop-blur text-tealhealth-100 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
              <GraduationCap size={14} />
              Final Year College Engineering Project
            </span>
            <span className="bg-emerald-400/20 text-emerald-300 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-emerald-400/30">
              Interactive GIS Prototype
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
            Geospatial Analysis of Public Healthcare Accessibility in Rural Communities
          </h1>

          <p className="text-xs sm:text-sm text-tealhealth-100 mt-2.5 leading-relaxed">
            <strong>Application: RuralHealth Access</strong> — A modern spatial decision-support platform designed to measure physical access barriers, evaluate medical service availability, and prioritize public healthcare investments across rural settlements.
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
              Generate Project Report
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
              <h2 className="text-base font-bold text-slate-900">Project Objective</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The project analyzes the accessibility of public healthcare services in rural communities using geospatial analysis. The primary purpose is to:
            </p>
            <ul className="mt-3 space-y-2 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <span><strong>Visualize Locations:</strong> Accurately map Community Health Centres, Primary Health Centres, and Sub-Centres alongside rural village settlements.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <span><strong>Measure Distance & Friction:</strong> Calculate actual transit distances and terrain-influenced travel times.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <span><strong>Catalogue Medical Services:</strong> Specify clinical interventions, bed capacities, and doctor allocations per tier.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-tealhealth-700 shrink-0 mt-0.5" />
                <span><strong>Identify Underserved Areas:</strong> Highlight isolated villages lacking timely emergency or obstetric care.</span>
              </li>
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-tealhealth-800 font-semibold">
            Outcome: Actionable spatial decision-support system for district health planners.
          </div>
        </div>

        {/* Problem Statement */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
                <AlertCircle size={20} />
              </div>
              <h2 className="text-base font-bold text-slate-900">Problem Statement</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Rural communities face acute disparities in healthcare access due to geographic isolation, rugged terrain, and unequal facility distribution:
            </p>
            <ul className="mt-3 space-y-2 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                <span><strong>Physical Distance Hurdles:</strong> Over 12% of the rural population lives beyond the 8 km benchmark from functional inpatient facilities.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                <span><strong>Terrain & Road Degradation:</strong> Unpaved tracks and monsoon creek overflows double travel times during emergencies.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                <span><strong>Service Tier Information Gaps:</strong> Villagers frequently travel to distant hospitals for basic services available at local Sub-Centres.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                <span><strong>Resource Allocation Inefficiencies:</strong> Public funds often get deployed without fine-grained spatial evidence.</span>
              </li>
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-rose-700 font-semibold">
            Challenge: Bridging the "Golden Hour" gap in rural health delivery.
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
            Project Methodology Flowchart
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            End-to-end spatial data processing pipeline from raw geographic coordinates to strategic planning insights.
          </p>
        </div>

        {/* Vertical/Horizontal Step Flow Diagram */}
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

      {/* Geospatial Analysis Approach & Expected Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Geospatial Analysis Approach */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Layers size={18} className="text-tealhealth-700" />
            <h2 className="text-base font-bold text-slate-900">Geospatial Analysis Approach</h2>
          </div>

          <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="font-bold text-slate-800">1. Spatial Buffering & Distance Decays</p>
              <p className="mt-0.5">Creating 3 km, 5 km, and 8 km concentric catchment zones around facilities to classify standard, moderate, and remote accessibility.</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="font-bold text-slate-800">2. Road Network Friction Modeling</p>
              <p className="mt-0.5">Factoring terrain slope, unpaved gravel tracks, and seasonal monsoon creek barriers to derive realistic travel times rather than purely geometric distances.</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="font-bold text-slate-800">3. 2-Step Floating Catchment Area (2SFCA)</p>
              <p className="mt-0.5">Evaluating physician-to-population and bed-to-population ratios within available travel time isochrones.</p>
            </div>
          </div>
        </div>

        {/* Expected Benefits */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck size={18} className="text-emerald-700" />
            <h2 className="text-base font-bold text-slate-900">Expected Public Health Benefits</h2>
          </div>

          <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
            <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
              <p className="font-bold text-emerald-950">Evidence-Based Resource Allocation</p>
              <p className="mt-0.5 text-slate-700">Enables district health officers to strategically position Mobile Medical Units (MMUs) and 108 Ambulances based on verified isolation scores.</p>
            </div>

            <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
              <p className="font-bold text-emerald-950">Optimized Telemedicine Deployment</p>
              <p className="mt-0.5 text-slate-700">Identifies peripheral Sub-Centres that benefit most from e-Sanjeevani video consultation terminals to offset doctor shortages.</p>
            </div>

            <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
              <p className="font-bold text-emerald-950">Infrastructure Upgradation Prioritization</p>
              <p className="mt-0.5 text-slate-700">Provides spatial data for PMGSY all-weather road linkages and culvert construction to remove seasonal travel bottlenecks.</p>
            </div>
          </div>
        </div>

      </div>

      {/* Demonstration / Disclaimer Banner */}
      <div className="p-4 bg-slate-100 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
        <p className="font-bold text-slate-700">College Academic Presentation Notice</p>
        <p className="text-[11px] mt-0.5">
          This system is developed strictly as an interactive frontend demonstration prototype for the college project "Geospatial Analysis of Public Healthcare Accessibility in Rural Communities". All facility names, coordinates, and demographic statistics represent realistic sample demonstration data.
        </p>
      </div>

    </div>
  );
};
