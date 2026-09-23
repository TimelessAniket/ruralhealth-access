import React, { useState, useRef, useEffect } from 'react';
import { 
  HeartHandshake, 
  MapPin, 
  Search, 
  Bell, 
  ChevronDown, 
  CheckCheck, 
  Building2, 
  Navigation2, 
  X,
  Menu,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TopNavbar = ({ onMobileMenuToggle }) => {
  const { 
    selectedDistrict, 
    setSelectedDistrict, 
    notifications, 
    unreadCount, 
    markAllNotificationsRead,
    villages,
    facilities,
    setCurrentTab
  } = useApp();

  const [searchOpen, setSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [districtDropdownOpen, setDistrictDropdownOpen] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);

  // Close search/notification dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Safe search filtering logic
  const query = localSearch.trim().toLowerCase();

  const filteredVillages = query === '' ? [] : villages.filter(v => {
    const name = String(v.name ?? '').toLowerCase();
    const subdistrict = String(v.subdistrict ?? '').toLowerCase();
    const district = String(v.district ?? '').toLowerCase();
    const villageCode = String(v.villageCode ?? '').toLowerCase();
    return name.includes(query) || subdistrict.includes(query) || district.includes(query) || villageCode.includes(query);
  }).slice(0, 4);

  const filteredFacilities = query === '' ? [] : facilities.filter(f => {
    const name = String(f.name ?? '').toLowerCase();
    const shortName = String(f.shortName ?? '').toLowerCase();
    const villageArea = String(f.villageArea ?? '').toLowerCase();
    const type = String(f.type ?? '').toLowerCase();
    const shortType = String(f.shortType ?? '').toLowerCase();
    return name.includes(query) || shortName.includes(query) || villageArea.includes(query) || type.includes(query) || shortType.includes(query);
  }).slice(0, 4);

  const handleSelectSearchResult = (type, item) => {
    if (type === 'village') {
      setCurrentTab('analysis', item.id, 'village');
    } else {
      setCurrentTab('map', item.id, 'facility');
    }
    setSearchOpen(false);
    setLocalSearch('');
  };

  const districtOptions = [
    'Buldhana District'
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 sm:px-6 py-2.5 transition-all">
      <div className="flex items-center justify-between gap-3">
        
        {/* Left: Mobile Toggle & Brand */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onMobileMenuToggle}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} />
          </button>

          <div 
            onClick={() => setCurrentTab('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-tealhealth-800 to-tealhealth-600 flex items-center justify-center text-white shadow-md shadow-tealhealth-900/10 group-hover:scale-105 transition-transform">
              <HeartHandshake size={22} className="stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-slate-900 leading-tight">
                  RuralHealth <span className="text-tealhealth-700">Access</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-tealhealth-100 text-tealhealth-800 border border-tealhealth-200">
                  GIS v2.4
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden md:block">
                Geospatial Healthcare Decision-Support
              </p>
            </div>
          </div>
        </div>

        {/* Center: Global Search Bar */}
        <div className="relative flex-1 max-w-md hidden sm:block" ref={searchRef}>
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search rural villages, health facilities, talukas..."
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              className="w-full pl-9 pr-8 py-1.5 text-xs sm:text-sm bg-slate-50/90 hover:bg-slate-100/90 focus:bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-tealhealth-600/20 focus:border-tealhealth-600 transition-all"
            />
            {localSearch && (
              <button 
                onClick={() => setLocalSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Search Dropdown Results */}
          {searchOpen && localSearch.trim() !== '' && (
            <div className="absolute top-full mt-1.5 left-0 right-0 bg-white rounded-xl shadow-xl border border-slate-200 py-2 max-h-80 overflow-y-auto z-50 animate-in fade-in slide-in-from-top-1">
              {filteredVillages.length === 0 && filteredFacilities.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-500">
                  No matching villages or facilities found for "{localSearch}"
                </div>
              ) : (
                <>
                  {filteredFacilities.length > 0 && (
                    <div className="px-3 py-1">
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">
                        Healthcare Facilities
                      </p>
                      {filteredFacilities.map(f => (
                        <div
                          key={f.id}
                          onClick={() => handleSelectSearchResult('facility', f)}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-tealhealth-50 text-xs cursor-pointer group"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <Building2 size={14} className="text-tealhealth-600 shrink-0" />
                            <div className="truncate">
                              <span className="font-semibold text-slate-800 group-hover:text-tealhealth-900">{f.name}</span>
                              <span className="text-[11px] text-slate-500 ml-1.5 font-normal">({f.villageArea})</span>
                            </div>
                          </div>
                          <span className="text-[10px] font-semibold text-tealhealth-800 bg-tealhealth-50 border border-tealhealth-200 px-2 py-0.5 rounded shrink-0 ml-2">
                            {f.shortType}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {filteredVillages.length > 0 && (
                    <div className="px-3 py-1 border-t border-slate-100 mt-1 pt-1.5">
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">
                        Rural Villages
                      </p>
                      {filteredVillages.map(v => (
                        <div
                          key={v.id}
                          onClick={() => handleSelectSearchResult('village', v)}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-sky-50 text-xs cursor-pointer group"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <MapPin size={14} className="text-sky-600 shrink-0" />
                            <div className="truncate">
                              <span className="font-semibold text-slate-800 group-hover:text-sky-900">{v.name}</span>
                              <span className="text-[11px] text-slate-500 ml-1.5 font-normal">
                                {v.subdistrict} • Pop: {(v.population ?? 0).toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 shrink-0 ml-2">
                            CAI: {(v.coreAccessIndex ?? 0).toFixed(1)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Right: Region Selector, Notifications & Presentation Badge */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Selected Region Dropdown */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setDistrictDropdownOpen(!districtDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 rounded-lg text-xs font-medium text-slate-700 transition-colors"
            >
              <Navigation2 size={13} className="text-tealhealth-700 fill-tealhealth-700" />
              <span className="truncate max-w-[170px]">{selectedDistrict}</span>
              <ChevronDown size={13} className="text-slate-400" />
            </button>

            {districtDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50">
                <div className="px-3 py-1 border-b border-slate-100 text-[11px] font-semibold text-slate-500">
                  Select Study Block
                </div>
                {districtOptions.map(opt => (
                  <button
                    key={opt}
                    onClick={() => {
                      setSelectedDistrict(opt);
                      setDistrictDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-50 ${selectedDistrict === opt ? 'font-bold text-tealhealth-800 bg-tealhealth-50/50' : 'text-slate-700'}`}
                  >
                    <span>{opt}</span>
                    {selectedDistrict === opt && <span className="w-1.5 h-1.5 rounded-full bg-tealhealth-600"></span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications Bell with Popup */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="View notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-1">
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800">GIS Spatial Alerts</span>
                    <span className="text-[10px] font-semibold bg-tealhealth-100 text-tealhealth-800 px-1.5 py-0.2 rounded-full">
                      {notifications.length}
                    </span>
                  </div>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllNotificationsRead}
                      className="text-[11px] text-tealhealth-700 hover:underline flex items-center gap-1 font-medium"
                    >
                      <CheckCheck size={12} /> Mark read
                    </button>
                  )}
                </div>

                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <div 
                      key={n.id} 
                      className={`p-3 text-xs hover:bg-slate-50 transition-colors ${!n.read ? 'bg-tealhealth-50/30' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-slate-800">{n.title}</p>
                        <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
                      </div>
                      <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">{n.message}</p>
                    </div>
                  ))}
                </div>

                <div className="px-3 pt-2 border-t border-slate-100 text-center">
                  <button 
                    onClick={() => {
                      setNotifOpen(false);
                      setCurrentTab('reports');
                    }}
                    className="text-xs font-semibold text-tealhealth-800 hover:text-tealhealth-900"
                  >
                    View All Analytical Reports →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Buldhana GIS Baseline Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-emerald-50 to-tealhealth-50 border border-emerald-200/80 rounded-lg text-emerald-900 shadow-sm">
            <ShieldCheck size={15} className="text-emerald-700 shrink-0" />
            <div className="leading-tight text-left">
              <p className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-800">Buldhana GIS</p>
              <p className="text-[11px] font-semibold text-slate-700 hidden lg:block">Baseline Evaluation</p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
