import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import { 
  Building2, 
  MapPin, 
  Stethoscope, 
  Bed, 
  Users, 
  Activity, 
  Layers, 
  Maximize2, 
  RotateCcw,
  Navigation,
  CheckCircle2,
  Clock,
  Ambulance,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { createFacilityIcon, createVillageIcon } from './CustomMapIcons';
import { StatusBadge, FacilityTypeBadge } from '../common/StatusBadge';

// Helper component to center/fit map on selection change
const MapController = ({ selectedPosition, zoom = 12 }) => {
  const map = useMap();
  useEffect(() => {
    if (selectedPosition) {
      map.flyTo(selectedPosition, zoom, { duration: 1.2 });
    }
  }, [selectedPosition, zoom, map]);
  return null;
};

export const LeafletMap = ({ 
  height = "520px", 
  showLegend = true, 
  showControls = true,
  allowBuffers = true,
  facilityFilter = 'All Types',
  villageFilter = 'All',
  onSelectEntity = null
}) => {
  const { 
    villages, 
    facilities, 
    selectedVillageId, 
    setSelectedVillageId,
    selectedFacilityId, 
    setSelectedFacilityId,
    openFacilityModal,
    setCurrentTab
  } = useApp();

  const [showBuffers, setShowBuffers] = useState(false);
  const [showVillages, setShowVillages] = useState(true);
  const [showFacilities, setShowFacilities] = useState(true);
  const [mapCenter, setMapCenter] = useState([20.5300, 76.2800]); // Buldhana, Maharashtra
  const [mapZoom, setMapZoom] = useState(10);

  // Filter facilities
  const filteredFacilities = facilities.filter(f => {
    if (facilityFilter !== 'All Types' && f.type !== facilityFilter) return false;
    return true;
  });

  // Filter villages
  const filteredVillages = villages.filter(v => {
    if (villageFilter !== 'All' && v.accessibilityCategory !== villageFilter) return false;
    return true;
  });

  const handleFacilityClick = (fac) => {
    setSelectedFacilityId(fac.id);
    if (onSelectEntity) onSelectEntity('facility', fac);
  };

  const handleVillageClick = (vlg) => {
    setSelectedVillageId(vlg.id);
    if (onSelectEntity) onSelectEntity('village', vlg);
  };

  const resetView = () => {
    setMapCenter([20.5300, 76.2800]);
    setMapZoom(10);
  };

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-slate-100" style={{ height }}>
      
      {/* Top Map Layer Control Overlay */}
      {showControls && (
        <div className="absolute top-3 left-3 z-[400] flex flex-wrap items-center gap-1.5 bg-white/95 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-200 shadow-md text-xs font-medium">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-1 flex items-center gap-1">
            <Layers size={13} className="text-tealhealth-700" />
            Layers:
          </span>
          <button
            onClick={() => setShowFacilities(!showFacilities)}
            className={`px-2 py-0.5 rounded transition-colors text-[11px] ${
              showFacilities ? 'bg-tealhealth-700 text-white font-semibold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Facilities ({filteredFacilities.length})
          </button>
          <button
            onClick={() => setShowVillages(!showVillages)}
            className={`px-2 py-0.5 rounded transition-colors text-[11px] ${
              showVillages ? 'bg-sky-600 text-white font-semibold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Villages ({filteredVillages.length})
          </button>
          {allowBuffers && (
            <button
              onClick={() => setShowBuffers(!showBuffers)}
              className={`px-2 py-0.5 rounded transition-colors text-[11px] ${
                showBuffers ? 'bg-amber-600 text-white font-semibold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              5km Catchment Rings
            </button>
          )}
        </div>
      )}

      {/* Reset Map View Button */}
      <button
        onClick={resetView}
        title="Reset Map Bounds"
        className="absolute top-3 right-3 z-[400] p-2 bg-white/95 backdrop-blur hover:bg-slate-100 text-slate-700 rounded-lg border border-slate-200 shadow-md transition-colors"
      >
        <RotateCcw size={15} />
      </button>

      {/* The Leaflet Map Canvas */}
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <MapController selectedPosition={mapCenter} zoom={mapZoom} />

        {/* Authenticated CARTO Voyager Tile Layer */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CartoDB</a> &copy; OpenStreetMap contributors'
          url={
            import.meta.env.VITE_CARTO_API_KEY
              ? `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${import.meta.env.VITE_CARTO_API_KEY}`
              : "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          }
        />

        {/* 5km Buffer Catchment Circles around Primary/Secondary Facilities */}
        {showBuffers && filteredFacilities.map((fac) => (
          <Circle
            key={`buffer-${fac.id}`}
            center={[fac.lat, fac.lng]}
            radius={5000}
            pathOptions={{
              color: fac.type === 'Community Health Centre' ? '#0f766e' : '#0284c7',
              fillColor: fac.type === 'Community Health Centre' ? '#14b8a6' : '#38bdf8',
              fillOpacity: 0.08,
              weight: 1.5,
              dashArray: '4, 4'
            }}
          />
        ))}

        {/* Healthcare Facility Markers */}
        {showFacilities && filteredFacilities.map((fac) => (
          <Marker
            key={fac.id}
            position={[fac.lat, fac.lng]}
            icon={createFacilityIcon(fac.type, fac.status, fac.id === selectedFacilityId)}
            eventHandlers={{
              click: () => handleFacilityClick(fac)
            }}
          >
            <Popup className="custom-popup" maxWidth={320}>
              <div className="p-3.5 text-xs text-slate-800">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <FacilityTypeBadge type={fac.type} />
                  <StatusBadge status={fac.status} size="sm" />
                </div>

                <h4 className="font-bold text-sm text-slate-900 leading-snug">
                  {fac.name}
                </h4>

                <div className="mt-2 space-y-1 text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px]">Village / Area:</span>
                    <strong className="text-slate-800">{fac.villageArea}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px]">Bed Capacity:</span>
                    <strong className="text-tealhealth-800">{fac.bedCapacity} Inpatient Beds</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px]">Emergency Ambulance:</span>
                    <span className={fac.ambulanceAvailable ? "text-emerald-700 font-semibold" : "text-slate-500"}>
                      {fac.ambulanceAvailable ? "108 Unit Active" : "On-Call"}
                    </span>
                  </div>
                </div>

                {/* Medical Services Summary Highlight */}
                <div className="mt-2 pt-2 border-t border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Key Medical Services ({fac.medicalServices.length})
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {fac.medicalServices.slice(0, 3).map((srv, idx) => (
                      <span key={idx} className="text-[10px] bg-tealhealth-50 text-tealhealth-800 px-1.5 py-0.5 rounded border border-tealhealth-100">
                        {srv.name.split('&')[0]}
                      </span>
                    ))}
                    {fac.medicalServices.length > 3 && (
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                        +{fac.medicalServices.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Interactive Action Button to open Modal */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openFacilityModal(fac);
                  }}
                  className="w-full mt-3 py-1.5 px-3 bg-tealhealth-700 hover:bg-tealhealth-800 text-white rounded-lg font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Sparkles size={13} />
                  <span>View Medical Services Offered</span>
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Rural Village Markers */}
        {showVillages && filteredVillages.map((vlg) => (
          <Marker
            key={vlg.id}
            position={[vlg.lat, vlg.lng]}
            icon={createVillageIcon(vlg.accessibilityCategory, vlg.id === selectedVillageId, vlg.name)}
            eventHandlers={{
              click: () => handleVillageClick(vlg)
            }}
          >
            <Popup className="custom-popup" maxWidth={300}>
              <div className="p-3 text-xs text-slate-800">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Rural Village</span>
                  <StatusBadge status={vlg.accessibilityCategory} size="sm" />
                </div>

                <h4 className="font-bold text-sm text-slate-900">{vlg.name}</h4>
                <p className="text-[11px] text-slate-500">Population: {vlg.population.toLocaleString()}</p>

                <div className="mt-2 space-y-1 bg-slate-50 p-2 rounded-lg border border-slate-100 text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px]">Nearest Facility:</span>
                    <strong className="text-slate-800 text-right truncate max-w-[140px]">{vlg.nearestFacilityName}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px]">Distance:</span>
                    <strong className="text-sky-800">{vlg.distance} km</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px]">Est. Travel Time:</span>
                    <strong className="text-slate-800">{vlg.travelTime} min</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px]">Access Score:</span>
                    <strong className="text-emerald-700">{vlg.accessibilityScore}/100</strong>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentTab('analysis', vlg.id, 'village');
                  }}
                  className="w-full mt-2.5 py-1 px-3 bg-sky-700 hover:bg-sky-800 text-white rounded-lg font-semibold text-xs transition-colors flex items-center justify-center gap-1"
                >
                  <span>Analyze Village Accessibility →</span>
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map Legend Overlay */}
      {showLegend && (
        <div className="absolute bottom-3 left-3 z-[400] bg-white/95 backdrop-blur p-2.5 rounded-xl border border-slate-200 shadow-md text-xs space-y-2 max-w-[210px] sm:max-w-xs">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
            GIS Map Legend
          </p>
          
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-teal-700 border border-teal-800 shrink-0"></span>
              <span className="truncate">CHC (Secondary)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-sky-600 border border-sky-700 shrink-0"></span>
              <span className="truncate">PHC (Primary)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-emerald-600 border border-emerald-700 shrink-0"></span>
              <span className="truncate">RHC (Rural Ctr)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-purple-600 border border-purple-700 shrink-0"></span>
              <span className="truncate">Sub-Centre (HWC)</span>
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-600">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Good (&lt;5km)</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>Mod (5-8km)</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              <span>Poor (&gt;8km)</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
