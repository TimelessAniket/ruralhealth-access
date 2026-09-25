import React from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  BarChart3, 
  Building2, 
  FileText, 
  ShieldAlert, 
  X,
  Stethoscope,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BULDHANA_DISTRICT_METRICS } from '../../data/buldhanaData';

export const Sidebar = ({ mobileOpen, onMobileClose }) => {
  const { currentTab, setCurrentTab, districtMetrics } = useApp();
  const priorityVillageCount = districtMetrics?.priorityVillageCount ?? BULDHANA_DISTRICT_METRICS.priorityVillageCount;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'map', label: 'Accessibility Map', icon: MapIcon, badge: 'GIS' },
    { id: 'planning', label: 'Facility Planning', icon: Sparkles, badge: 'AI' },
    { id: 'analysis', label: 'Area Analysis', icon: BarChart3, badge: null },
    { id: 'facilities', label: 'Healthcare Facilities', icon: Building2, badge: 'Services' },
    { id: 'reports', label: 'Reports & Insights', icon: FileText, badge: 'Export' },
  ];

  const handleNavClick = (tabId) => {
    setCurrentTab(tabId);
    if (onMobileClose) {
      onMobileClose();
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div 
          onClick={onMobileClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:static lg:z-10`}>
        
        {/* Mobile Header in Sidebar */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100 lg:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-tealhealth-700 text-white flex items-center justify-center font-bold">
              <Stethoscope size={18} />
            </div>
            <span className="font-bold text-slate-800 text-sm">RuralHealth Access</span>
          </div>
          <button 
            onClick={onMobileClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Section */}
        <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 mb-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              GIS Navigation
            </p>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-tealhealth-700 text-white shadow-sm shadow-tealhealth-900/10 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon 
                    size={18} 
                    className={`transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-tealhealth-700'
                    }`} 
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                    isActive 
                      ? 'bg-tealhealth-800 text-tealhealth-100' 
                      : 'bg-slate-100 text-slate-600 group-hover:bg-tealhealth-50 group-hover:text-tealhealth-800'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Quick Priority Callout in Sidebar */}
        <div className="p-3 m-3 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200/70 text-xs">
          <div className="flex items-center gap-1.5 text-amber-800 font-bold mb-1">
            <ShieldAlert size={14} className="text-amber-600 shrink-0" />
            <span>Priority Attention</span>
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            {priorityVillageCount} villages fall within the bottom accessibility quartile in the current baseline.
          </p>
          <button 
            onClick={() => handleNavClick('reports')}
            className="mt-2 text-[11px] font-semibold text-amber-800 hover:text-amber-900 hover:underline inline-flex items-center gap-1"
          >
            Review Spatial Findings →
          </button>
        </div>

        {/* Academic / College Project Footer */}
        <div className="p-3.5 border-t border-slate-100 bg-slate-50/50">
          <div className="text-[11px] text-slate-500">
            <p className="font-semibold text-slate-700">RuralHealth Access</p>
            <p className="text-[10px] text-slate-400 truncate">Geospatial Healthcare Decision System</p>
          </div>
        </div>
      </aside>
    </>
  );
};
