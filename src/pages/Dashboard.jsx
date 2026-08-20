import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Compass, 
  Activity, 
  ShieldAlert, 
  TrendingUp, 
  FileSpreadsheet, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  HelpCircle,
  Stethoscope,
  Sparkles,
  Bed,
  Ambulance,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { MetricCard } from '../components/common/MetricCard';
import { StatusBadge, FacilityTypeBadge } from '../components/common/StatusBadge';
import { LeafletMap } from '../components/map/LeafletMap';
import { 
  ACCESSIBILITY_TREND_DATA, 
  PRIORITY_UNDERSERVED_AREAS 
} from '../data/analyticsData';

export const Dashboard = () => {
  const { 
    districtMetrics, 
    setCurrentTab, 
    openFacilityModal, 
    facilities, 
    villages,
    setReportModalOpen
  } = useApp();

  const [mapFacilityFilter, setMapFacilityFilter] = useState('All Types');
  const [mapStatusFilter, setMapStatusFilter] = useState('All');

  // Custom chart tooltip
  const CustomChartTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-xl shadow-xl border border-slate-200 text-xs">
          <p className="font-bold text-slate-900">{label}</p>
          <div className="mt-1 space-y-0.5 text-slate-600">
            <p>Access Score: <strong className="text-tealhealth-700 font-bold">{data.score}/100</strong></p>
            <p>Distance to Facility: <strong>{data.distance} km</strong></p>
            <p>Est. Travel Time: <strong>{data.travelTime} min</strong></p>
            <p>Status: <span className="font-semibold text-slate-800">{data.status}</span></p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Page Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-tealhealth-800 bg-tealhealth-50 px-2.5 py-0.5 rounded-full border border-tealhealth-200">
              Spatial Decision-Support System
            </span>
            <span className="text-xs text-slate-400">• Fictional Demonstration Dataset</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Rural Healthcare Accessibility
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
            Geospatial analysis of healthcare service accessibility across rural communities.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setCurrentTab('map')}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <Compass size={16} />
            <span>Full GIS Map</span>
          </button>
          <button
            onClick={() => setReportModalOpen(true)}
            className="px-4 py-2 bg-tealhealth-700 hover:bg-tealhealth-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5"
          >
            <FileSpreadsheet size={16} />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* 4 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Rural Areas Analyzed"
          value={districtMetrics.totalRuralAreas}
          subtitle="Villages & Tribal Hamlets"
          icon={MapPin}
          colorScheme="sky"
        />
        <MetricCard
          title="Healthcare Facilities"
          value={districtMetrics.totalFacilities}
          subtitle="CHCs, PHCs, Sub-Centres"
          icon={Building2}
          colorScheme="teal"
        />
        <MetricCard
          title="Average Distance"
          value={districtMetrics.averageDistanceKm}
          unit="km"
          subtitle="~19.8 min travel time"
          icon={Compass}
          colorScheme="amber"
        />
        <MetricCard
          title="Overall Accessibility"
          value={districtMetrics.overallAccessibilityPercent}
          unit="%"
          subtitle="Index across all settlements"
          icon={Activity}
          trend="+4.2%"
          trendLabel="vs last year"
          colorScheme="emerald"
        />
      </div>

      {/* Accessibility Summary (Good 72%, Moderate 18%, Poor 10%) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Activity size={18} className="text-tealhealth-700" />
              <span>Accessibility Classification Summary</span>
            </h2>
            <p className="text-xs text-slate-500">
              Distribution of population access levels based on spatial distance and travel time thresholds
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full w-fit">
            Total Analyzed: 24 Rural Settlements
          </span>
        </div>

        {/* 3 Categories Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Good Accessibility */}
          <div className="p-4 rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 to-emerald-50/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-600" />
                Good Accessibility
              </span>
              <span className="text-2xl font-extrabold text-emerald-900">72%</span>
            </div>
            <div className="w-full bg-emerald-200 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-emerald-600 h-full rounded-full" style={{ width: '72%' }}></div>
            </div>
            <p className="text-[11px] text-emerald-800/80 mt-2">
              Within 5 km radius or &lt;15 min travel time to functional Primary or Community Health Centre.
            </p>
          </div>

          {/* Moderate Accessibility */}
          <div className="p-4 rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50/70 to-amber-50/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                <AlertTriangle size={16} className="text-amber-600" />
                Moderate Accessibility
              </span>
              <span className="text-2xl font-extrabold text-amber-900">18%</span>
            </div>
            <div className="w-full bg-amber-200 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: '18%' }}></div>
            </div>
            <p className="text-[11px] text-amber-800/80 mt-2">
              5–8 km distance or 15–30 min travel time; primary reliance on Health Sub-Centres.
            </p>
          </div>

          {/* Poor Accessibility */}
          <div className="p-4 rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50/70 to-rose-50/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-800 flex items-center gap-1.5">
                <XCircle size={16} className="text-rose-600" />
                Poor Accessibility
              </span>
              <span className="text-2xl font-extrabold text-rose-900">10%</span>
            </div>
            <div className="w-full bg-rose-200 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-rose-600 h-full rounded-full" style={{ width: '10%' }}></div>
            </div>
            <p className="text-[11px] text-rose-800/80 mt-2">
              &gt;8 km distance or &gt;30 min travel time with terrain friction (hills, unpaved tracks, water bodies).
            </p>
          </div>

        </div>
      </div>

      {/* Main Interactive Map Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Compass size={18} className="text-tealhealth-700" />
              <span>Interactive Geospatial Map (Devgad Rural District)</span>
            </h2>
            <p className="text-xs text-slate-500">
              Click on any healthcare facility or village marker to inspect distance, travel time, and medical services offered.
            </p>
          </div>

          {/* Map Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={mapFacilityFilter}
              onChange={(e) => setMapFacilityFilter(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:ring-1 focus:ring-tealhealth-600"
            >
              <option value="All Types">All Facility Types</option>
              <option value="Community Health Centre">Community Health Centre (CHC)</option>
              <option value="Primary Health Centre">Primary Health Centre (PHC)</option>
              <option value="Rural Health Centre">Rural Health Centre (RHC)</option>
              <option value="Sub-Centre">Health Sub-Centre (HWC)</option>
            </select>

            <select
              value={mapStatusFilter}
              onChange={(e) => setMapStatusFilter(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:ring-1 focus:ring-tealhealth-600"
            >
              <option value="All">All Village Statuses</option>
              <option value="Good">Good (&lt;5km)</option>
              <option value="Moderate">Moderate (5-8km)</option>
              <option value="Poor">Poor (&gt;8km)</option>
            </select>
          </div>
        </div>

        {/* Map Canvas */}
        <LeafletMap 
          height="480px"
          facilityFilter={mapFacilityFilter}
          villageFilter={mapStatusFilter}
          showControls={true}
          showLegend={true}
        />
      </div>

      {/* 2 Column Grid: Priority Underserved Areas & Healthcare Accessibility Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Priority Areas (5 Cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert size={18} className="text-rose-600" />
                <span>Priority Underserved Areas</span>
              </h2>
              <span className="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
                Action Required
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Rural settlements exhibiting lowest access scores requiring immediate intervention.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase font-bold text-slate-400 bg-slate-50/60">
                    <th className="py-2.5 px-3">Area</th>
                    <th className="py-2.5 px-2">Nearest Facility</th>
                    <th className="py-2.5 px-2">Distance</th>
                    <th className="py-2.5 px-2 text-right">Accessibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {PRIORITY_UNDERSERVED_AREAS.map((item, idx) => (
                    <tr 
                      key={idx}
                      onClick={() => setCurrentTab('analysis')}
                      className="hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-3 font-semibold text-slate-900 flex items-center gap-1.5">
                        <MapPin size={13} className="text-rose-500 shrink-0" />
                        <span>{item.area}</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="truncate block max-w-[130px]">{item.nearestFacility}</span>
                        <span className="text-[10px] text-slate-400">({item.facilityType})</span>
                      </td>
                      <td className="py-3 px-2 font-mono font-semibold text-slate-800">
                        {item.distance}
                        <span className="block text-[10px] font-normal text-slate-400">{item.travelTime}</span>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <StatusBadge status="Poor" size="sm" customLabel={item.accessibility} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 text-[11px]">Primary hurdle: Remote terrain & unpaved roads</span>
            <button
              onClick={() => setCurrentTab('reports')}
              className="text-xs font-semibold text-tealhealth-700 hover:text-tealhealth-800 flex items-center gap-1"
            >
              <span>View Policy Solutions</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {/* Healthcare Accessibility Trend / Comparison Chart (6 Cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp size={18} className="text-tealhealth-700" />
                <span>Healthcare Accessibility Index by Village</span>
              </h2>
              <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                Score (0-100)
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Comparative accessibility scores across studied rural settlements in Devgad block.
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ACCESSIBILITY_TREND_DATA}
                  margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="area" 
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    angle={-45}
                    textAnchor="end"
                    interval={0}
                  />
                  <YAxis 
                    domain={[0, 100]}
                    tick={{ fontSize: 10, fill: '#64748b' }}
                  />
                  <Tooltip content={<CustomChartTooltip />} />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {ACCESSIBILITY_TREND_DATA.map((entry, index) => {
                      let color = '#0d9488'; // teal for good
                      if (entry.status === 'Poor') color = '#ef4444';
                      else if (entry.status === 'Moderate') color = '#f59e0b';
                      return <Cell key={`cell-${index}`} fill={color} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-center gap-4 text-[11px] text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-tealhealth-600"></span>
              <span>Good (&gt;70)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500"></span>
              <span>Moderate (50-70)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-rose-500"></span>
              <span>Poor (&lt;50)</span>
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
