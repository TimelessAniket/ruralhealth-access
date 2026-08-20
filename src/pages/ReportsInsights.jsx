import React from 'react';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Printer, 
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
  Award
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
  DISTANCE_DISTRIBUTION_DATA, 
  FACILITY_TIER_DISTRIBUTION, 
  KEY_FINDINGS, 
  RECOMMENDATIONS,
  PRIORITY_UNDERSERVED_AREAS
} from '../data/analyticsData';

export const ReportsInsights = () => {
  const { districtMetrics, setReportModalOpen, setCurrentTab } = useApp();

  const pieData = [
    { name: 'Good Access (<5km)', value: 72, color: '#0d9488' },
    { name: 'Moderate Access (5-8km)', value: 18, color: '#f59e0b' },
    { name: 'Poor Access (>8km)', value: 10, color: '#ef4444' }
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
            <span className="text-xs text-slate-400">• Academic Evaluation Ready</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Geospatial Reports, Analytics & Insights
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Synthesized public health accessibility findings, spatial disparities, and evidence-based planning recommendations.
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

      {/* 4 Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="District Accessibility Index"
          value={districtMetrics.overallAccessibilityPercent}
          unit="%"
          subtitle="Target threshold: >70%"
          icon={Activity}
          colorScheme="teal"
        />
        <MetricCard
          title="Mean Facility Distance"
          value={districtMetrics.averageDistanceKm}
          unit="km"
          subtitle="Standard rural radius: 5.0 km"
          icon={Compass}
          colorScheme="sky"
        />
        <MetricCard
          title="Average Transit Time"
          value={districtMetrics.averageTravelTimeMinutes}
          unit="min"
          subtitle="Golden hour window: <30 min"
          icon={TrendingUp}
          colorScheme="emerald"
        />
        <MetricCard
          title="Priority Attention Settlements"
          value="3"
          unit="Villages"
          subtitle="Critical spatial isolation (>8 km)"
          icon={ShieldAlert}
          colorScheme="amber"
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
                <span>Accessibility Tier Distribution</span>
              </h2>
              <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                % of Rural Population
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Breakdown of rural population categorized by GIS travel impedance to nearest healthcare facility.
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
                  <Tooltip formatter={(val) => `${val}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
            <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-100">
              <span className="text-[10px] uppercase font-bold text-emerald-800">Good (72%)</span>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">&lt;5 km Proximity</p>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg border border-amber-100">
              <span className="text-[10px] uppercase font-bold text-amber-800">Moderate (18%)</span>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">5 - 8 km Buffer</p>
            </div>
            <div className="p-2 bg-rose-50 rounded-lg border border-rose-100">
              <span className="text-[10px] uppercase font-bold text-rose-800">Poor (10%)</span>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">&gt;8 km Friction</p>
            </div>
          </div>
        </div>

        {/* Bar Chart: Distance Frequency Distribution (6 Cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Compass size={18} className="text-sky-700" />
                <span>Distance Threshold Breakdown</span>
              </h2>
              <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                Settlements Count
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Number of rural villages grouped by road distance to nearest public medical center.
            </p>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={DISTANCE_DISTRIBUTION_DATA}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip formatter={(val, name, props) => [`${val} Settlements (${props.payload.percentage}%)`, 'Count']} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {DISTANCE_DISTRIBUTION_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
            <span>Critical threshold: 8 km (National Rural Health benchmark)</span>
            <span className="text-rose-600 font-semibold">12% beyond threshold</span>
          </div>
        </div>

      </div>

      {/* Priority Areas Requiring Strategic Intervention */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert size={18} className="text-rose-600" />
              <span>Priority Rural Settlements Requiring Urgent Intervention</span>
            </h2>
            <p className="text-xs text-slate-500">
              Targeted geospatial intervention plan for isolated and low-accessibility rural clusters.
            </p>
          </div>
          <span className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
            High Vulnerability Index
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {PRIORITY_UNDERSERVED_AREAS.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                    <MapPin size={16} className="text-rose-500" />
                    {item.area} Village
                  </span>
                  <p className="text-xs text-slate-500">Population: {item.population} • Distance: <strong>{item.distance}</strong> ({item.travelTime})</p>
                </div>
                <StatusBadge status="Poor" size="sm" customLabel={item.accessibility} />
              </div>

              <div className="mt-3 pt-3 border-t border-slate-200/80 space-y-1.5 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Primary Hurdle: </span>
                  <span className="text-slate-700 font-medium">{item.primaryHurdle}</span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-tealhealth-200 text-tealhealth-900">
                  <span className="text-[10px] font-bold uppercase text-tealhealth-700 block">Strategic Action Recommended:</span>
                  <span className="font-semibold">{item.actionRequired}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Analytical Findings (Formatted as Analytical Insight Cards) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles size={18} className="text-tealhealth-700" />
              <span>Key Analytical Findings from Geospatial Assessment</span>
            </h2>
            <p className="text-xs text-slate-500">
              Evidence-based observations derived from network distance and facility service capacity mapping.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {KEY_FINDINGS.map((finding) => (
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
              Targeted healthcare infrastructure and transport enhancements for rural decision-makers.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {RECOMMENDATIONS.map((rec) => (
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
