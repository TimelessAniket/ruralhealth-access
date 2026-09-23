// Buldhana Healthcare and Accessibility Dataset Module (v0.3 Baseline)
// Imports official baseline JSON data for Buldhana District.
// Facilities: 8 facilities with verified baseline facility-level coordinates.
// Villages: 1,417 coordinate-valid villages (27 coordinate-lacking records excluded).
// Analytics: Aggregated metrics, trend distributions, key findings, and recommendations.

import facilitiesData from './buldhana/facilities.json' with { type: 'json' };
import villagesData from './buldhana/villages.json' with { type: 'json' };
import analyticsData from './buldhana/analytics.json' with { type: 'json' };

// Core exported datasets
export const BULDHANA_FACILITIES = facilitiesData;
export const BULDHANA_VILLAGES = villagesData;
export const BULDHANA_ANALYTICS = analyticsData;

// Individual analytics section exports for modular consumption
export const BULDHANA_DISTRICT_METRICS = analyticsData.DISTRICT_METRICS;
export const BULDHANA_ACCESSIBILITY_TREND_DATA = analyticsData.ACCESSIBILITY_TREND_DATA;
export const BULDHANA_DISTANCE_DISTRIBUTION_DATA = analyticsData.DISTANCE_DISTRIBUTION_DATA;
export const BULDHANA_FACILITY_TIER_DISTRIBUTION = analyticsData.FACILITY_TIER_DISTRIBUTION;
export const BULDHANA_PRIORITY_UNDERSERVED_AREAS = analyticsData.PRIORITY_UNDERSERVED_AREAS;
export const BULDHANA_KEY_FINDINGS = analyticsData.KEY_FINDINGS;
export const BULDHANA_RECOMMENDATIONS = analyticsData.RECOMMENDATIONS;

/**
 * Facility types present in the baseline Buldhana facilities dataset (8 facilities):
 * 1. "District Hospital" (1 facility: DH Buldhana)
 * 2. "Primary Health Center" (2 facilities: PHC Ganeshpur, PHC Nandura)
 * 3. "Rural Hospital" (4 facilities: RH Lonar, RH Mehkar, RH Motala, RH Sindkhed Raja)
 * 4. "Sub District Hospital" (1 facility: Sub DH Malkapur)
 *
 * NOTE: Health Sub-Centres and Community Health Centres from the 68-facility official
 * directory currently lack verified facility-level coordinates and are excluded from v0.3.
 */
export const BULDHANA_FACILITY_TYPES_RAW = Object.freeze([
  'District Hospital',
  'Primary Health Center',
  'Rural Hospital',
  'Sub District Hospital'
]);

// UI filter-ready list including 'All Types'
export const BULDHANA_FACILITY_TYPES = Object.freeze([
  'All Types',
  ...BULDHANA_FACILITY_TYPES_RAW
]);

/**
 * Helper to look up a Buldhana facility by ID
 * @param {string} id - e.g. "fac-bld-01"
 * @returns {object} Facility record or fallback to the first facility
 */
export const getBuldhanaFacilityById = (id) => {
  return BULDHANA_FACILITIES.find(f => f.id === id) || BULDHANA_FACILITIES[0];
};

/**
 * Helper to look up a Buldhana village by ID
 * @param {string} id - e.g. "vlg-bld-529243"
 * @returns {object} Village record or fallback to the first village
 */
export const getBuldhanaVillageById = (id) => {
  return BULDHANA_VILLAGES.find(v => v.id === id) || BULDHANA_VILLAGES[0];
};
