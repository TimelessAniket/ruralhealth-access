// Aggregated analytics, statistics, and GIS findings for Devgad Rural District
// Disclaimer: Demonstration data for college project presentation.

export const DISTRICT_METRICS = {
  totalRuralAreas: 24,
  totalFacilities: 18,
  averageDistanceKm: 6.4,
  overallAccessibilityPercent: 72,
  totalPopulationAnalyzed: 48200,
  averageTravelTimeMinutes: 19.8,
  maternalDeliveryCoverage: 84.5,
  emergencyAmbulanceCoverage: 76.2,
  statusSummary: {
    good: {
      label: "Good Accessibility",
      percentage: 72,
      count: 17,
      description: "Within 5 km or <15 min travel time to functional PHC/CHC",
      badgeColor: "emerald"
    },
    moderate: {
      label: "Moderate Accessibility",
      percentage: 18,
      count: 4,
      description: "5–8 km distance or 15–30 min travel time to nearest facility",
      badgeColor: "amber"
    },
    poor: {
      label: "Poor Accessibility",
      percentage: 10,
      count: 3,
      description: ">8 km distance or >30 min travel time / terrain hurdles",
      badgeColor: "rose"
    }
  }
};

export const ACCESSIBILITY_TREND_DATA = [
  { area: "Devkheda", score: 91, distance: 1.8, travelTime: 6, status: "Good" },
  { area: "Wavanje", score: 89, distance: 2.5, travelTime: 8, status: "Good" },
  { area: "Chandanpur", score: 88, distance: 2.1, travelTime: 7, status: "Good" },
  { area: "Belapur", score: 82, distance: 3.4, travelTime: 11, status: "Good" },
  { area: "Rampur", score: 78, distance: 4.8, travelTime: 14, status: "Good" },
  { area: "Pimpalgaon", score: 71, distance: 5.1, travelTime: 17, status: "Good" },
  { area: "Shivtara", score: 65, distance: 6.2, travelTime: 21, status: "Moderate" },
  { area: "Sonapur", score: 53, distance: 7.8, travelTime: 26, status: "Moderate" },
  { area: "Malvandi", score: 46, distance: 8.9, travelTime: 30, status: "Poor" },
  { area: "Navli", score: 42, distance: 9.6, travelTime: 32, status: "Poor" },
  { area: "Khadki", score: 31, distance: 11.2, travelTime: 41, status: "Poor" },
  { area: "Morbe", score: 28, distance: 12.4, travelTime: 45, status: "Poor" }
];

export const DISTANCE_DISTRIBUTION_DATA = [
  { range: "0 - 3 km", count: 7, percentage: 29, color: "#0d9488" },
  { range: "3 - 5 km", count: 10, percentage: 42, color: "#14b8a6" },
  { range: "5 - 8 km", count: 4, percentage: 17, color: "#f59e0b" },
  { range: "> 8 km", count: 3, percentage: 12, color: "#ef4444" }
];

export const FACILITY_TIER_DISTRIBUTION = [
  { tier: "Community Health Centres (CHC)", count: 3, beds: 84, color: "#0f766e" },
  { tier: "Primary Health Centres (PHC)", count: 7, beds: 42, color: "#0284c7" },
  { tier: "Rural Health Centres (RHC)", count: 2, beds: 20, color: "#10b981" },
  { tier: "Health Sub-Centres (HWC)", count: 6, beds: 12, color: "#8b5cf6" }
];

export const PRIORITY_UNDERSERVED_AREAS = [
  {
    area: "Morbe",
    nearestFacility: "Chandanpur Rural Health Centre",
    facilityType: "RHC",
    distance: "12.4 km",
    travelTime: "45 min",
    accessibility: "Poor (28%)",
    population: 760,
    primaryHurdle: "Rocky unpaved trail; coastal hill isolation",
    actionRequired: "Establish Mobile Medical Unit weekly outpost & bridge link"
  },
  {
    area: "Khadki",
    nearestFacility: "Shivtara Health & Wellness Sub-Centre",
    facilityType: "Sub-Centre",
    distance: "11.2 km",
    travelTime: "41 min",
    accessibility: "Poor (31%)",
    population: 980,
    primaryHurdle: "Damaged hill tracks; lack of public transit",
    actionRequired: "Upgraded Sub-Centre node with tele-medicine terminal"
  },
  {
    area: "Navli",
    nearestFacility: "Navli Village Health Sub-Centre",
    facilityType: "Sub-Centre",
    distance: "9.6 km",
    travelTime: "32 min",
    accessibility: "Poor (42%)",
    population: 1420,
    primaryHurdle: "Plateau gradient; sub-centre staffed only on part-time schedule",
    actionRequired: "Deploy full-time CHO and 24x7 emergency transport call unit"
  },
  {
    area: "Malvandi",
    nearestFacility: "Navli Village Health Sub-Centre",
    facilityType: "Sub-Centre",
    distance: "8.9 km",
    travelTime: "30 min",
    accessibility: "Poor (46%)",
    population: 1150,
    primaryHurdle: "Creek crossing impassable during severe monsoons",
    actionRequired: "All-weather culvert road linkage & emergency feeder boat"
  }
];

export const KEY_FINDINGS = [
  {
    id: "f-1",
    title: "Distance Threshold Disparity",
    metric: "3 Villages Exceed 8 km Threshold",
    description: "Spatial buffer analysis reveals that 12% of the rural population resides beyond the recommended 8 km radius from an emergency secondary healthcare provider (PHC/CHC).",
    impact: "High Vulnerability",
    severity: "danger"
  },
  {
    id: "f-2",
    title: "Terrain-Induced Travel Time Friction",
    metric: "+180% Travel Delay in Hilly Corridors",
    description: "While straight-line Euclidean distance appears moderate in northern sectors, actual travel times double or triple due to winding unpaved ghat roads and creek crossings.",
    impact: "Delayed Emergency Care",
    severity: "warning"
  },
  {
    id: "f-3",
    title: "e-Sanjeevani Telemedicine Mitigation",
    metric: "+34% Access Improvement in Sub-Centres",
    description: "Sub-Centres equipped with tablet-based tele-consultation kiosks (e.g. Shivtara, Pimpalgaon) effectively bridge the doctor vacancy gap for routine and non-communicable conditions.",
    impact: "High Cost-Effectiveness",
    severity: "success"
  },
  {
    id: "f-4",
    title: "Maternal Delivery Coverage Hubs",
    metric: "84.5% Population within 30 min of Labor Room",
    description: "Centrally located PHCs (Rampur, Belapur, Devkheda) ensure high coverage for 24x7 normal deliveries, but peripheral clusters (Morbe, Khadki) still experience delayed transfers.",
    impact: "Moderate Gap Remaining",
    severity: "info"
  }
];

export const RECOMMENDATIONS = [
  {
    id: "r-1",
    category: "Mobile Infrastructure",
    title: "Deploy Targeted Mobile Medical Units (MMU)",
    description: "Schedule bi-weekly Mobile Medical Vans equipped with basic diagnostic kits and essential medications to service remote clusters (Morbe, Khadki, Malvandi).",
    timeline: "0 - 3 Months",
    priority: "Immediate"
  },
  {
    id: "r-2",
    category: "Facility Upgrade",
    title: "Upgrade Navli Sub-Centre to 24x7 Health & Wellness Centre",
    description: "Install full-time Community Health Officer (CHO), dedicated solar backup, and continuous e-Sanjeevani tele-consultation equipment at Navli.",
    timeline: "3 - 6 Months",
    priority: "High"
  },
  {
    id: "r-3",
    category: "Road & GIS Connectivity",
    title: "Prioritize All-Weather Road Links under PMGSY",
    description: "Upgrade the 7.2 km Khadki-Shivtara gravel trail and construct a drainage culvert on the Malvandi creek crossing to prevent monsoon isolation.",
    timeline: "6 - 12 Months",
    priority: "Strategic"
  },
  {
    id: "r-4",
    category: "Emergency Transit",
    title: "Station Dedicated First-Responder Bike Ambulances",
    description: "Place 2 rugged 108 GPS-tracked First-Responder 2-wheeler ambulances in foothill sectors to provide vital stabilization within the golden hour.",
    timeline: "1 - 3 Months",
    priority: "Immediate"
  }
];
