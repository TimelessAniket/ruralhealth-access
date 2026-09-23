import React from 'react';
import { 
  FileText, 
  Sparkles, 
  ShieldAlert, 
  TrendingUp, 
  Activity, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  Building2, 
  Compass, 
  ArrowRight,
  Layers,
  Info
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { MetricCard } from '../components/common/MetricCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  BULDHANA_DISTRICT_METRICS,
  BULDHANA_DISTANCE_DISTRIBUTION_DATA, 
  BULDHANA_FACILITY_TIER_DISTRIBUTION, 
  BULDHANA_KEY_FINDINGS, 
  BULDHANA_RECOMMENDATIONS,
  BULDHANA_PRIORITY_UNDERSERVED_AREAS
} from '../data/buldhanaData';

export const ReportsInsights = () => {
  const { setReportModalOpen } = useApp();

  // Color mapping for distance distribution bars (fallback since color is null in baseline JSON)
  const distanceColors = ['#0d9488', '#38bdf8', '#f59e0b', '#f97316', '#ef4444'];
  const distanceDistributionData = BULDHANA_DISTANCE_DISTRIBUTION_DATA.map((entry, idx) => ({
    ...entry,
    color: entry.color || distanceColors[idx % distanceColors.length]
  }));

  // Real quartile distribution from Buldhana district metrics
  const pieData = [
    { 
      name: 'Higher Access (Top Quartile)', 
      value: Math.round(BULDHANA_DISTRICT_METRICS.statusSummary.good.percentage * 10) / 10, 
      count: BULDHANA_DISTRICT_METRICS.statusSummary.good.count,
      color: '#0d9488' 
    },
    { 
      name: 'Middle Access (Q1–Q3)', 
      value: Math.round(BULDHANA_DISTRICT_METRICS.statusSummary.moderate.percentage * 10) / 10, 
      count: BULDHANA_DISTRICT_METRICS.statusSummary.moderate.count,
      color: '#f59e0b' 
    },
    { 
      name: 'Lower Access (Bottom Quartile)', 
      value: Math.round(BULDHANA_DISTRICT_METRICS.statusSummary.poor.percentage * 10) / 10, 
      count: BULDHANA_DISTRICT_METRICS.statusSummary.poor.count,
      color: '#ef4444' 
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Page Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2.5 py-0.5 rounded-full border border-tealhealth-200">
              Spatial Analytics & Policy Intelligence
            </span>
            <span className="text-xs text-slate-400">• Buldhana District Baseline (v0.3)</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Geospatial Reports, Analytics & Insights
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
            Synthesized public healthcare accessibility findings, spatial disparities, facility inventory audit, and evidence-based planning recommendations for Buldhana District.
          </p>
        </div>

        {/* Generate Report Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setReportModalOpen(true)}
            className="px-5 py-2.5 bg-tealhealth-700 hover:bg-tealhealth-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-tealhealth-900/10 transition-all flex items-center gap-2 hover:scale-[1.02]"
          >
            <Sparkles size={16} />
            <span>Generate Official Report</span>
          </button>
        </div>
      </div>

      {/* Baseline Dataset Parameters & Limitations Banner */}
      <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-xl flex items-start gap-3 text-xs text-amber-950">
        <ShieldAlert size={18} className="text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-amber-900">Baseline Dataset Parameters & Known Modeling Limitations (v0.3)</p>
          <ul className="list-disc list-inside space-y-0.5 text-amber-900/90 leading-relaxed">
            <li><strong>Facility Baseline:</strong> Only <strong>8 of the 68 official government facilities</strong> currently have verified facility-level coordinates included in the baseline accessibility model. The remaining 60 facilities (including Sub-Centres and CHCs) are recorded in the official directory but lack verified facility centroids.</li>
            <li><strong>Village Coordinates:</strong> <strong>1,417 village records</strong> have verified Survey of India coordinates; <strong>27 records</strong> lack usable coordinates and were excluded from spatial scoring to avoid coordinate fabrication.</li>
            <li><strong>Distance Metric:</strong> All distances are computed via <strong>Haversine straight-line (Euclidean) formulation</strong>. Routable road network distances will be incorporated in future phases.</li>
            <li><strong>Travel Time:</strong> Travel time is <strong>Not modeled</strong> in the baseline dataset.</li>
          </ul>
        </div>
      </div>

      {/* 6 Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <MetricCard
          title="Villages Analyzed"
          value={BULDHANA_DISTRICT_METRICS.villagesWithUsableCoordinates.toLocaleString()}
          unit="Settlements"
          subtitle="27 records excluded"
          icon={MapPin}
          colorScheme="teal"
        />
        <MetricCard
          title="Facilities Modeled"
          value={BULDHANA_DISTRICT_METRICS.totalFacilitiesModeled}
          unit="Facilities"
          subtitle="Verified coordinates"
          icon={Building2}
          colorScheme="emerald"
        />
        <MetricCard
          title="Official Inventory"
          value={BULDHANA_DISTRICT_METRICS.totalFacilitiesInventory}
          unit="Facilities"
          subtitle="60 pending coordinates"
          icon={Layers}
          colorScheme="sky"
        />
        <MetricCard
          title="Mean Core Access (CAI)"
          value={BULDHANA_DISTRICT_METRICS.averageCoreAccessibilityIndex.toFixed(1)}
          unit="/ 100"
          subtitle="Median: 24.1 (Q1: 20.3)"
          icon={Activity}
          colorScheme="purple"
        />
        <MetricCard
          title="Mean Primary Distance"
          value={BULDHANA_DISTRICT_METRICS.averagePrimaryDistanceKm.toFixed(1)}
          unit="km"
          subtitle="Straight-line to PHC"
          icon={Compass}
          colorScheme="amber"
        />
        <MetricCard
          title="Mean Secondary Distance"
          value={BULDHANA_DISTRICT_METRICS.averageSecondaryDistanceKm.toFixed(1)}
          unit="km"
          subtitle="Distance to RH / Sub DH"
          icon={TrendingUp}
          colorScheme="rose"
        />
      </div>

      {/* Analytics Charts Grid: Accessibility Distribution & Distance Buckets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Doughnut Chart: Population Access Distribution (6 Cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Activity size={18} className="text-tealhealth-700" />
                <span>Accessibility Tier Distribution (Quartiles)</span>
              </h2>
              <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                1,417 Settlements
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Breakdown of Buldhana rural settlements categorized by Core Accessibility Index (CAI) quartile thresholds.
            </p>

            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val, name, props) => [`${val}% (${props.payload.count} Settlements)`, props.payload.name]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
            <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-100">
              <span className="text-[10px] uppercase font-bold text-emerald-800">Higher (25.1%)</span>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">355 Villages (CAI ≥ 29.3)</p>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg border border-amber-100">
              <span className="text-[10px] uppercase font-bold text-amber-800">Middle (49.9%)</span>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">707 Villages (20.3–29.3)</p>
            </div>
            <div className="p-2 bg-rose-50 rounded-lg border border-rose-100">
              <span className="text-[10px] uppercase font-bold text-rose-800">Lower (25.1%)</span>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">355 Villages (CAI &lt; 20.3)</p>
            </div>
          </div>
        </div>

        {/* Bar Chart: Distance Frequency Distribution (6 Cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Compass size={18} className="text-sky-700" />
                <span>Primary Facility Distance Distribution</span>
              </h2>
              <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                Settlements Count
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Number of rural villages grouped by straight-line distance to nearest modeled primary healthcare center (PHC).
            </p>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={distanceDistributionData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip formatter={(val, name, props) => [`${val} Settlements (${props.payload.percentage.toFixed(1)}%)`, 'Settlements']} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {distanceDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
            <span>Critical threshold: &gt;25 km straight-line distance</span>
            <span className="text-rose-600 font-semibold">64.6% of settlements (916 villages)</span>
          </div>
        </div>

      </div>

      {/* Modeled Facility Tiers Breakdown */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Building2 size={18} className="text-tealhealth-700" />
              <span>Modeled Baseline Healthcare Facility Distribution</span>
            </h2>
            <p className="text-xs text-slate-500">
              Breakdown of public facilities included in the v0.3 accessibility model by administrative tier.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
            8 Modeled of 68 in Inventory
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BULDHANA_FACILITY_TIER_DISTRIBUTION.map((tier, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-900 block">{tier.tier}</span>
                <span className="text-[10px] text-slate-500 uppercase font-medium">Facility Tier</span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-tealhealth-800">{tier.count}</span>
                <span className="text-[10px] text-slate-400 block font-semibold">Facilities</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500 flex items-center gap-2">
          <Info size={14} className="text-slate-400 shrink-0" />
          <span>Clinical metrics such as bed capacities and staffing rosters are not present in the baseline dataset and are intentionally omitted to maintain data integrity.</span>
        </div>
      </div>

      {/* Priority Areas Requiring Strategic Intervention */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert size={18} className="text-rose-600" />
              <span>Priority Rural Settlements Identified for Planning Investigation</span>
            </h2>
            <p className="text-xs text-slate-500">
              Settlements exhibiting high population and severe spatial distance constraints to nearest primary care facility.
            </p>
          </div>
          <span className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
            High Priority Screening Layer
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {BULDHANA_PRIORITY_UNDERSERVED_AREAS.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                    <MapPin size={16} className="text-rose-500" />
                    {item.area} Village
                  </span>
                  <p className="text-xs text-slate-500">
                    Population: <strong className="text-slate-700">{(item.population ?? 0).toLocaleString()}</strong> • Nearest: <strong className="text-slate-700">{item.nearestFacility}</strong>
                  </p>
                </div>
                <StatusBadge status="Poor" size="sm" customLabel={`CAI: ${item.accessibility}`} />
              </div>

              <div className="mt-3 pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Distance: </span>
                  <span className="text-slate-800 font-semibold">{item.distance}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Travel Time: </span>
                  <span className="text-amber-800 font-semibold">{item.travelTime || 'Not modeled'}</span>
                </div>
              </div>

              <div className="mt-2 space-y-1 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Primary Hurdle: </span>
                  <span className="text-slate-700 font-medium">{item.primaryHurdle}</span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-tealhealth-200 text-tealhealth-900">
                  <span className="text-[10px] font-bold uppercase text-tealhealth-700 block">Recommended Action:</span>
                  <span className="font-semibold">{item.actionRequired}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Analytical Findings */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles size={18} className="text-tealhealth-700" />
              <span>Key Analytical Findings from Geospatial Baseline</span>
            </h2>
            <p className="text-xs text-slate-500">
              Verified baseline observations derived from spatial proximity calculations across 1,417 Buldhana settlements.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BULDHANA_KEY_FINDINGS.map((finding) => (
            <div 
              key={finding.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">{finding.title}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-tealhealth-100 text-tealhealth-800 border border-tealhealth-200">
                    {finding.metric}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {finding.description}
                </p>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-400 font-medium">Impact Assessment:</span>
                <span className="font-semibold text-slate-800">{finding.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strategic Planning Recommendations */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Lightbulb size={18} className="text-amber-600" />
              <span>Actionable Policy & Spatial Planning Recommendations</span>
            </h2>
            <p className="text-xs text-slate-500">
              Next-phase enhancements and data governance recommendations for Buldhana healthcare accessibility.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {BULDHANA_RECOMMENDATIONS.map((rec) => (
            <div
              key={rec.id}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-tealhealth-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2 py-0.5 rounded border border-tealhealth-200">
                    {rec.category}
                  </span>
                  <span className="text-xs font-bold text-slate-900">{rec.title}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  {rec.description}
                </p>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Priority: {rec.priority}
                </span>
                <span className="text-[11px] text-slate-400">Timeline: {rec.timeline}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
