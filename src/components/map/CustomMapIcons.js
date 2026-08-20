import L from 'leaflet';

// Create custom SVG DivIcons for Leaflet
export const createFacilityIcon = (type, status = 'Good', isSelected = false) => {
  let bgColor = '#0f766e'; // teal-700
  let ringColor = '#0d9488';
  let label = 'CHC';
  let iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12"/><path d="M6 12h12"/><rect width="20" height="20" x="2" y="2" rx="4"/></svg>`;

  if (type === 'Primary Health Centre') {
    bgColor = '#0284c7'; // sky-600
    ringColor = '#38bdf8';
    label = 'PHC';
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5v14"/><path d="M5 12h14"/></svg>`;
  } else if (type === 'Rural Health Centre') {
    bgColor = '#059669'; // emerald-600
    ringColor = '#34d399';
    label = 'RHC';
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v4"/><path d="M10 10h4"/></svg>`;
  } else if (type === 'Sub-Centre') {
    bgColor = '#7c3aed'; // purple-600
    ringColor = '#a78bfa';
    label = 'HWC';
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`;
  }

  const selectedRing = isSelected ? 'box-shadow: 0 0 0 4px #fbbf24, 0 8px 16px rgba(0,0,0,0.3); transform: scale(1.15);' : 'box-shadow: 0 4px 10px rgba(0,0,0,0.2);';

  const html = `
    <div style="
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      background: ${bgColor};
      color: #ffffff;
      border-radius: 10px;
      border: 2px solid #ffffff;
      ${selectedRing}
      transition: all 0.2s ease-in-out;
      cursor: pointer;
    ">
      ${iconSvg}
      <span style="font-size: 8px; font-weight: 800; line-height: 1; margin-top: 1px; letter-spacing: 0.5px;">${label}</span>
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
    iconSize: [36, 42],
    iconAnchor: [18, 42],
    popupAnchor: [0, -38]
  });
};

export const createVillageIcon = (category = 'Good', isSelected = false, villageName = '') => {
  let dotColor = '#10b981'; // green
  let haloColor = 'rgba(16, 185, 129, 0.2)';

  if (category === 'Poor') {
    dotColor = '#ef4444'; // red
    haloColor = 'rgba(239, 68, 68, 0.25)';
  } else if (category === 'Moderate') {
    dotColor = '#f59e0b'; // amber
    haloColor = 'rgba(245, 158, 11, 0.2)';
  }

  const selectedBorder = isSelected ? 'border: 2px solid #1e293b; box-shadow: 0 0 0 3px #fde047;' : 'border: 2px solid #ffffff;';

  const html = `
    <div style="
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      background: ${haloColor};
      border-radius: 50%;
      cursor: pointer;
    ">
      <div style="
        width: 14px;
        height: 14px;
        background: ${dotColor};
        border-radius: 50%;
        ${selectedBorder}
        box-shadow: 0 2px 5px rgba(0,0,0,0.15);
      "></div>
    </div>
  `;

  return L.divIcon({
    className: 'custom-village-marker',
    html,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
  });
};
