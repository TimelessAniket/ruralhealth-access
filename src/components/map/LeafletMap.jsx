import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Layers,
  RotateCcw,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { createVillageIcon } from './CustomMapIcons';
import { StatusBadge, FacilityTypeBadge } from '../common/StatusBadge';

// Helper component to center/fit map on selection change
const MapController = ({ selectedPosition, zoom = 9 }) => {
  const map = useMap();
  useEffect(() => {
    if (selectedPosition) {
      map.flyTo(selectedPosition, zoom, { duration: 1.2 });
    }
  }, [selectedPosition, zoom, map]);
  return null;
};

// Facility marker icon generator for Buldhana baseline types and hypothetical scenario facilities
const createBuldhanaFacilityIcon = (fac, isSelected = false) => {
  const isHypothetical = Boolean(fac.isHypothetical || fac.isScenario);
  const shortType = fac.shortType || (
    isHypothetical
      ? (fac.type === 'Rural Hospital' ? 'AI-RH' : fac.type === 'Sub District Hospital' ? 'AI-SDH' : 'AI-PHC')
      : (
        fac.type === 'District Hospital' ? 'DH' :
        fac.type === 'Sub District Hospital' ? 'SDH' :
        fac.type === 'Rural Hospital' ? 'RH' : 'PHC'
      )
  );

  let bgColor = '#0f766e'; // teal-700 (DH)
  if (isHypothetical) {
    bgColor = '#7c3aed'; // violet-600 for model-generated hypothetical facilities
  } else if (shortType === 'PHC' || fac.type === 'Primary Health Center') {
    bgColor = '#0284c7'; // sky-600
  } else if (shortType === 'RH' || fac.type === 'Rural Hospital') {
    bgColor = '#059669'; // emerald-600
  } else if (shortType === 'SDH' || fac.type === 'Sub District Hospital') {
    bgColor = '#0369a1'; // sky-700
  }

  const selectedRing = isSelected
    ? 'box-shadow: 0 0 0 4px #fbbf24, 0 8px 16px rgba(0,0,0,0.3); transform: scale(1.15);'
    : (isHypothetical
        ? 'box-shadow: 0 0 0 3px #c4b5fd, 0 6px 14px rgba(124,58,237,0.35);'
        : 'box-shadow: 0 4px 10px rgba(0,0,0,0.2);');

  const html = `
    <div style="
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      background: ${bgColor};
      color: #ffffff;
      border-radius: 10px;
      border: 2px solid #ffffff;
      ${selectedRing}
      transition: all 0.2s ease-in-out;
      cursor: pointer;
    ">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12"/><path d="M6 12h12"/><rect width="20" height="20" x="2" y="2" rx="4"/></svg>
      <span style="font-size: 8px; font-weight: 800; line-height: 1; margin-top: 1px; letter-spacing: 0.5px;">${shortType}</span>
      <div style="
        position: absolute;
        bottom: -5px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 5px solid transparent;
        border-right: 5px solid transparent;
        border-top: 5px solid ${bgColor};
      "></div>
    </div>
  `;

  return L.divIcon({
    className: 'custom-facility-marker',
    html,
    iconSize: [38, 44],
    iconAnchor: [19, 44],
    popupAnchor: [0, -40]
  });
};

export const LeafletMap = ({
  height = "520px",
  showLegend = true,
  showControls = true,
  allowBuffers = true,
  facilityFilter = 'All Types',
  villageFilter = 'All',
  onSelectEntity = null,
  customVillages = null,
  customFacilities = null,
  hypotheticalFacilities = [],
  centerOverride = null,
  zoomOverride = null
}) => {
  const {
    villages: contextVillages,
    facilities: contextFacilities,
    selectedVillageId,
    setSelectedVillageId,
    selectedFacilityId,
    setSelectedFacilityId,
    setCurrentTab
  } = useApp();

  const villages = customVillages || contextVillages;
  const facilities = customFacilities || contextFacilities;

  const [showBuffers, setShowBuffers] = useState(false);
  const [showVillages, setShowVillages] = useState(true);
  const [showFacilities, setShowFacilities] = useState(true);
  const [mapCenter, setMapCenter] = useState(centerOverride || [20.4500, 76.3500]); // Buldhana District centroid
  const [mapZoom, setMapZoom] = useState(zoomOverride || 9);

  // Filter facilities
  const filteredFacilities = facilities.filter(f => {
    if (!facilityFilter || facilityFilter === 'All Types') return true;
    if (f.type === facilityFilter || f.shortType === facilityFilter) return true;
    const normFilter = facilityFilter.toLowerCase().replace('centre', 'center');
    const normType = (f.type || '').toLowerCase().replace('centre', 'center');
    return normType.includes(normFilter) || normFilter.includes(normType);
  });

  // Combined facilities including hypothetical scenario facilities
  const allFacilitiesToRender = [
    ...filteredFacilities,
    ...hypotheticalFacilities
  ];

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
    setMapCenter(centerOverride || [20.4500, 76.3500]);
    setMapZoom(zoomOverride || 9);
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
        title="Reset Map Bounds to Buldhana District"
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

        {/* Buffer Catchment Circles around Primary/Secondary Facilities */}
        {showBuffers && allFacilitiesToRender.map((fac) => {
          const isHypo = Boolean(fac.isHypothetical || fac.isScenario);
          const radius = fac.type === 'Rural Hospital' ? 13390 : (fac.type === 'District Hospital' || fac.type === 'Sub District Hospital' ? 15000 : 6280);
          return (
            <Circle
              key={`buffer-${fac.id}`}
              center={[fac.lat, fac.lng]}
              radius={radius}
              pathOptions={{
                color: isHypo ? '#7c3aed' : (fac.type === 'District Hospital' ? '#0f766e' : fac.type === 'Primary Health Center' ? '#0284c7' : '#059669'),
                fillColor: isHypo ? '#a855f7' : (fac.type === 'District Hospital' ? '#14b8a6' : fac.type === 'Primary Health Center' ? '#38bdf8' : '#34d399'),
                fillOpacity: isHypo ? 0.12 : 0.08,
                weight: isHypo ? 2 : 1.5,
                dashArray: isHypo ? '6, 6' : '4, 4'
              }}
            />
          );
        })}

        {/* Healthcare Facility Markers (Baseline + Hypothetical) */}
        {showFacilities && allFacilitiesToRender.map((fac) => (
          <Marker
            key={fac.id}
            position={[fac.lat, fac.lng]}
            icon={createBuldhanaFacilityIcon(fac, fac.id === selectedFacilityId)}
            eventHandlers={{
              click: () => handleFacilityClick(fac)
            }}
          >
            <Popup className="custom-popup" maxWidth={340}>
              {fac.isHypothetical ? (
                <div className="p-3.5 text-xs text-slate-800">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                      Model-Generated Hypothetical Facility
                    </span>
                    <span className="text-[10px] font-bold text-purple-700 bg-purple-100/60 px-1.5 py-0.5 rounded">
                      #{fac.selectedInIteration || fac.iteration || 1}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 leading-snug">
                    {fac.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Proposed at: <strong className="text-slate-800">{fac.candidateVillageName || fac.villageArea}</strong> ({fac.subdistrict})
                  </p>

                  <div className="mt-2 space-y-1.5 text-slate-600 bg-purple-50/50 p-2.5 rounded-lg border border-purple-100 text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Facility Type:</span>
                      <strong className="text-slate-800">{fac.type}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Coordinates:</span>
                      <span className="font-mono text-slate-700">{fac.lat?.toFixed(4)}°N, {fac.lng?.toFixed(4)}°E</span>
                    </div>
                    {fac.marginalGain !== undefined && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Marginal Gain:</span>
                        <strong className="text-purple-700 font-mono">+{typeof fac.marginalGain === 'number' ? fac.marginalGain.toFixed(1) : fac.marginalGain}</strong>
                      </div>
                    )}
                    {fac.villagesImproved !== undefined && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Settlements Benefited:</span>
                        <strong className="text-emerald-700 font-semibold">{fac.villagesImproved} villages</strong>
                      </div>
                    )}
                    {fac.populationAffected !== undefined && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Catchment Population:</span>
                        <strong className="text-slate-800">{fac.populationAffected.toLocaleString()} residents</strong>
                      </div>
                    )}
                  </div>

                  <div className="mt-2 text-[10px] text-amber-800 bg-amber-50 p-1.5 rounded border border-amber-200 leading-snug">
                    ⚠️ <strong>Hypothetical Simulation:</strong> Model-generated decision-support candidate. Does not exist in the official facility database.
                  </div>
                </div>
              ) : (
                <div className="p-3.5 text-xs text-slate-800">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <FacilityTypeBadge type={fac.type} />
                    <StatusBadge status={fac.status} size="sm" />
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 leading-snug">
                    {fac.name}
                  </h4>

                  <div className="mt-2 space-y-1.5 text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Taluka / Area:</span>
                      <strong className="text-slate-800">{fac.villageArea}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Govt Ambulances:</span>
                      <strong className="text-tealhealth-800">{fac.governmentAmbulances ?? 0} Vehicles</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">MEMS 108 Units:</span>
                      <strong className="text-emerald-700 font-semibold">{fac.mems108Ambulances ?? 0} Stationed</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Coordinate Level:</span>
                      <span className="font-mono text-[10px] text-slate-700 bg-slate-200/60 px-1.5 py-0.5 rounded">
                        {fac.coordinateStatus}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Coordinate Confidence:</span>
                      <span className="text-[11px] font-semibold text-emerald-700 capitalize flex items-center gap-1">
                        <ShieldCheck size={12} className="text-emerald-600" />
                        {fac.coordinateConfidence}
                      </span>
                    </div>
                  </div>

                  {fac.officialSourceUrl && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">Official Portal:</span>
                      <a
                        href={fac.officialSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-tealhealth-700 hover:text-tealhealth-800 font-semibold underline truncate max-w-[170px] inline-flex items-center gap-1"
                      >
                        <span>Buldhana District Health</span>
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  )}
                </div>
              )}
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
                <p className="text-[11px] text-slate-500">
                  Taluka: {vlg.subdistrict || vlg.district} • Pop: {vlg.population ? vlg.population.toLocaleString() : 'N/A'}
                </p>

                <div className="mt-2 space-y-1 bg-slate-50 p-2 rounded-lg border border-slate-100 text-slate-600">
                  {vlg.nearestPrimaryFacility && (
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Nearest PHC:</span>
                      <strong className="text-slate-800 text-right truncate max-w-[140px]" title={vlg.nearestPrimaryFacility}>
                        {vlg.nearestPrimaryFacility}
                      </strong>
                    </div>
                  )}
                  {typeof vlg.primaryDistanceKm === 'number' && (
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">PHC Distance:</span>
                      <strong className="text-sky-800">{vlg.primaryDistanceKm.toFixed(1)} km</strong>
                    </div>
                  )}
                  {typeof vlg.secondaryDistanceKm === 'number' && (
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Secondary Dist:</span>
                      <strong className="text-slate-700">{vlg.secondaryDistanceKm.toFixed(1)} km</strong>
                    </div>
                  )}
                  {typeof vlg.coreAccessIndex === 'number' && (
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Core Access Index:</span>
                      <strong className="text-emerald-700">{vlg.coreAccessIndex.toFixed(1)}/100</strong>
                    </div>
                  )}
                  {typeof vlg.roadConnectivityIndex === 'number' && (
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Road Connectivity:</span>
                      <strong className="text-slate-700">{vlg.roadConnectivityIndex.toFixed(0)}%</strong>
                    </div>
                  )}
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
            Buldhana GIS Map Legend
          </p>

          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-teal-700 border border-teal-800 shrink-0"></span>
              <span className="truncate">DH (District Hosp)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-sky-700 border border-sky-800 shrink-0"></span>
              <span className="truncate">SDH (Sub-District)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-emerald-600 border border-emerald-700 shrink-0"></span>
              <span className="truncate">RH (Rural Hosp)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-sky-600 border border-sky-700 shrink-0"></span>
              <span className="truncate">PHC (Primary Ctr)</span>
            </div>
            {hypotheticalFacilities.length > 0 && (
              <div className="flex items-center gap-1.5 col-span-2 pt-1 border-t border-slate-100 text-purple-900 font-semibold">
                <span className="w-2.5 h-2.5 rounded bg-purple-600 border border-purple-700 shrink-0"></span>
                <span className="truncate">AI Scenario Facility ({hypotheticalFacilities.length})</span>
              </div>
            )}
          </div>

          <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-600">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Good (Top 25%)</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>Moderate</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              <span>Poor (Bottom 25%)</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
