/**
 * RuralHealth Access — Scenario Engine (Phase 1)
 *
 * Deterministic, pure JavaScript what-if facility scenario simulation engine.
 * Faithfully reproduces the Buldhana spatial accessibility model (v0.3 baseline):
 *
 * Distance: Haversine distance with Earth radius 6371.0088 km.
 * Primary Access: P = 6.28 / (6.28 + nearest_primary_distance)
 * Secondary Access: S = 13.39 / (13.39 + nearest_secondary_distance)
 * Core Accessibility Index: CAI = 100 * sqrt(P * S)
 * Population-Weighted Deficit: PWAD = population * (1 - CAI / 100)
 * Referral distance: Computed and reported separately; does NOT contribute to CAI.
 *
 * Pure, in-memory calculation: NEVER mutates the input facilities or villages arrays.
 */

// Model Constants
export const EARTH_RADIUS_KM = 6371.0088;
export const PRIMARY_RADIUS_KM = 6.28;
export const SECONDARY_RADIUS_KM = 13.39;

// Facility Tier Categorization
export const FACILITY_TIERS = Object.freeze({
  PRIMARY: Object.freeze(['Primary Health Center', 'PHC']),
  SECONDARY: Object.freeze(['Rural Hospital', 'Community Health Centre', 'CHC']),
  REFERRAL: Object.freeze([
    'Sub District Hospital',
    'Sub-District Hospital',
    'District Hospital',
    'General Hospital'
  ])
});

/**
 * Resolves a facility type string to its canonical accessibility tier: 'PRIMARY', 'SECONDARY', or 'REFERRAL'.
 * Returns null if type is unrecognized or invalid.
 *
 * @param {string} type - Raw facility type string
 * @returns {'PRIMARY' | 'SECONDARY' | 'REFERRAL' | null}
 */
export function getFacilityTier(type) {
  if (!type || typeof type !== 'string') return null;
  const normalized = type.trim().toLowerCase().replace(/[-_]/g, ' ');

  for (const t of FACILITY_TIERS.PRIMARY) {
    if (t.toLowerCase().replace(/[-_]/g, ' ') === normalized) return 'PRIMARY';
  }
  for (const t of FACILITY_TIERS.SECONDARY) {
    if (t.toLowerCase().replace(/[-_]/g, ' ') === normalized) return 'SECONDARY';
  }
  for (const t of FACILITY_TIERS.REFERRAL) {
    if (t.toLowerCase().replace(/[-_]/g, ' ') === normalized) return 'REFERRAL';
  }
  return null;
}

/**
 * Computes great-circle distance between two coordinate pairs using the standard Haversine formula
 * with the exact baseline Earth radius (6371.0088 km).
 *
 * @param {number} lat1 - Latitude of point 1 in decimal degrees
 * @param {number} lon1 - Longitude of point 1 in decimal degrees
 * @param {number} lat2 - Latitude of point 2 in decimal degrees
 * @param {number} lon2 - Longitude of point 2 in decimal degrees
 * @returns {number} Distance in kilometers, or NaN if invalid inputs
 */
export function haversineKm(lat1, lon1, lat2, lon2) {
  if (
    typeof lat1 !== 'number' || typeof lon1 !== 'number' ||
    typeof lat2 !== 'number' || typeof lon2 !== 'number' ||
    isNaN(lat1) || isNaN(lon1) || isNaN(lat2) || isNaN(lon2)
  ) {
    return NaN;
  }

  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);

  const sinHalfLat = Math.sin(dLat / 2);
  const sinHalfLon = Math.sin(dLon / 2);

  const a = sinHalfLat * sinHalfLat + Math.cos(phi1) * Math.cos(phi2) * sinHalfLon * sinHalfLon;
  const c = 2 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, a))));

  return EARTH_RADIUS_KM * c;
}

/**
 * Calculates a tier access score using non-linear distance decay:
 * Access Score = Reference Radius / (Reference Radius + Distance)
 *
 * @param {number} distanceKm - Straight-line distance in kilometers
 * @param {number} referenceRadiusKm - Reference radius (6.28 km for primary, 13.39 km for secondary)
 * @returns {number} Value in range [0, 1]
 */
export function calculateAccessScore(distanceKm, referenceRadiusKm) {
  if (typeof distanceKm !== 'number' || distanceKm < 0 || !isFinite(distanceKm)) {
    return 0;
  }
  if (typeof referenceRadiusKm !== 'number' || referenceRadiusKm <= 0 || !isFinite(referenceRadiusKm)) {
    return 0;
  }
  return referenceRadiusKm / (referenceRadiusKm + distanceKm);
}

/**
 * Calculates the Core Accessibility Index (CAI) on a standardized 0–100 scale:
 * CAI = 100 * sqrt(P * S)
 *
 * Supports both [0, 1] ratios and [0, 100] percentage representations defensively.
 *
 * @param {number} primaryScore - Primary access ratio P (or percentage)
 * @param {number} secondaryScore - Secondary access ratio S (or percentage)
 * @returns {number} Composite CAI score in range [0, 100]
 */
export function calculateCAI(primaryScore, secondaryScore) {
  if (
    typeof primaryScore !== 'number' ||
    typeof secondaryScore !== 'number' ||
    primaryScore <= 0 ||
    secondaryScore <= 0 ||
    !isFinite(primaryScore) ||
    !isFinite(secondaryScore)
  ) {
    return 0;
  }
  if (primaryScore <= 1 && secondaryScore <= 1) {
    return 100 * Math.sqrt(primaryScore * secondaryScore);
  }
  return Math.sqrt(primaryScore * secondaryScore);
}

/**
 * Calculates the Population-Weighted Accessibility Deficit (PWAD):
 * PWAD = Population * (1 - CAI / 100)
 *
 * @param {number} population - Village resident population count
 * @param {number} cai - Core Accessibility Index [0, 100]
 * @returns {number} Population-weighted deficit
 */
export function calculatePWAD(population, cai) {
  if (typeof population !== 'number' || population <= 0 || !isFinite(population)) {
    return 0;
  }
  const safeCAI = (typeof cai === 'number' && isFinite(cai)) ? Math.min(100, Math.max(0, cai)) : 0;
  return population * (1 - safeCAI / 100);
}

/**
 * Finds the nearest facility to given coordinates from an array of facilities.
 *
 * @param {number} villageLat - Village latitude
 * @param {number} villageLng - Village longitude
 * @param {Array<object>} facilityList - Array of valid facility records
 * @returns {{ distance: number, facility: object | null }}
 */
export function findNearestFacility(villageLat, villageLng, facilityList) {
  if (!Array.isArray(facilityList) || facilityList.length === 0) {
    return { distance: Infinity, facility: null };
  }
  let minDistance = Infinity;
  let nearestFacility = null;

  for (let i = 0; i < facilityList.length; i++) {
    const fac = facilityList[i];
    const dist = haversineKm(villageLat, villageLng, fac.lat, fac.lng);
    if (!isNaN(dist) && dist < minDistance) {
      minDistance = dist;
      nearestFacility = fac;
    }
  }

  return { distance: minDistance, facility: nearestFacility };
}

/**
 * Runs a deterministic what-if facility scenario.
 * Temporarily adds one hypothetical candidate facility in-memory, recalculates multi-tier
 * accessibility for all coordinate-valid settlements, and derives before/after metrics.
 *
 * NEVER mutates the input villages or facilities arrays.
 *
 * @param {object} params
 * @param {Array<object>} params.villages - Array of village records
 * @param {Array<object>} params.facilities - Array of existing facility records
 * @param {object} params.candidateFacility - Hypothetical candidate facility { id, name, type, lat, lng }
 * @returns {object} Scenario outcome summary, before/after statistics, improvement deltas, and affected villages.
 */
export function runFacilityScenario({ villages, facilities, candidateFacility }) {
  // 1. Defensive parameter validation
  if (!candidateFacility || typeof candidateFacility !== 'object') {
    throw new Error('candidateFacility is required and must be an object.');
  }
  if (
    typeof candidateFacility.lat !== 'number' ||
    typeof candidateFacility.lng !== 'number' ||
    isNaN(candidateFacility.lat) ||
    isNaN(candidateFacility.lng)
  ) {
    throw new Error('candidateFacility must provide valid numerical "lat" and "lng" coordinates.');
  }
  if (
    candidateFacility.lat < -90 ||
    candidateFacility.lat > 90 ||
    candidateFacility.lng < -180 ||
    candidateFacility.lng > 180
  ) {
    throw new Error(`candidateFacility coordinates out of bounds: lat=${candidateFacility.lat}, lng=${candidateFacility.lng}`);
  }

  const candidateTier = getFacilityTier(candidateFacility.type);
  if (!candidateTier) {
    throw new Error(
      `Invalid facility type: "${candidateFacility.type}". Must match a valid Primary, Secondary, or Referral tier.`
    );
  }

  if (!Array.isArray(villages)) {
    throw new Error('villages parameter must be an array.');
  }
  if (!Array.isArray(facilities)) {
    throw new Error('facilities parameter must be an array.');
  }

  // 2. Filter and categorize baseline facilities (defensive against missing coordinates)
  const validFacilities = facilities.filter(f =>
    f &&
    typeof f.lat === 'number' &&
    typeof f.lng === 'number' &&
    !isNaN(f.lat) &&
    !isNaN(f.lng) &&
    typeof f.type === 'string'
  );

  const primaryFacilities = validFacilities.filter(f => getFacilityTier(f.type) === 'PRIMARY');
  const secondaryFacilities = validFacilities.filter(f => getFacilityTier(f.type) === 'SECONDARY');
  const referralFacilities = validFacilities.filter(f => getFacilityTier(f.type) === 'REFERRAL');

  // Candidate facility representation
  const candidateRecord = Object.freeze({
    id: candidateFacility.id || 'candidate-scenario-1',
    name: candidateFacility.name || `Proposed ${candidateFacility.type}`,
    type: candidateFacility.type,
    tier: candidateTier,
    lat: candidateFacility.lat,
    lng: candidateFacility.lng
  });

  let sumCAI0 = 0;
  let sumPWAD0 = 0;
  let sumCAI1 = 0;
  let sumPWAD1 = 0;
  let validVillageCount = 0;

  const affectedVillages = [];

  // 3. Process every village against baseline and scenario
  for (let i = 0; i < villages.length; i++) {
    const v = villages[i];
    if (
      !v ||
      typeof v.lat !== 'number' ||
      typeof v.lng !== 'number' ||
      isNaN(v.lat) ||
      isNaN(v.lng)
    ) {
      // Defensive: skip settlements lacking usable centroid coordinates
      continue;
    }

    const population = (typeof v.population === 'number' && !isNaN(v.population) && v.population > 0)
      ? v.population
      : 0;

    validVillageCount++;

    // Baseline nearest distances from coordinates
    const nearestP0 = findNearestFacility(v.lat, v.lng, primaryFacilities);
    const nearestS0 = findNearestFacility(v.lat, v.lng, secondaryFacilities);
    const nearestR0 = findNearestFacility(v.lat, v.lng, referralFacilities);

    const dP0 = nearestP0.distance;
    const dS0 = nearestS0.distance;
    const dR0 = nearestR0.distance;

    // Baseline access scores and metrics
    const P0 = calculateAccessScore(dP0, PRIMARY_RADIUS_KM);
    const S0 = calculateAccessScore(dS0, SECONDARY_RADIUS_KM);
    const cai0 = calculateCAI(P0, S0);
    const pwad0 = calculatePWAD(population, cai0);

    sumCAI0 += cai0;
    sumPWAD0 += pwad0;

    // Distance from village centroid to candidate facility
    const distToCandidate = haversineKm(v.lat, v.lng, candidateRecord.lat, candidateRecord.lng);

    // Scenario nearest distances depending on candidate tier
    let dP1 = dP0;
    let facP1 = nearestP0.facility;
    let dS1 = dS0;
    let facS1 = nearestS0.facility;
    let dR1 = dR0;
    let facR1 = nearestR0.facility;

    let relevantBaselineFac = null;
    let relevantScenarioFac = null;
    let relevantBaselineDist = null;
    let relevantScenarioDist = null;
    let isImproved = false;

    if (candidateTier === 'PRIMARY') {
      relevantBaselineFac = nearestP0.facility ? (nearestP0.facility.name || nearestP0.facility.shortName) : null;
      relevantBaselineDist = dP0;

      if (distToCandidate < dP0) {
        dP1 = distToCandidate;
        facP1 = candidateRecord;
        isImproved = true;
      }
      relevantScenarioFac = facP1 ? (facP1.name || facP1.shortName) : null;
      relevantScenarioDist = dP1;
    } else if (candidateTier === 'SECONDARY') {
      relevantBaselineFac = nearestS0.facility ? (nearestS0.facility.name || nearestS0.facility.shortName) : null;
      relevantBaselineDist = dS0;

      if (distToCandidate < dS0) {
        dS1 = distToCandidate;
        facS1 = candidateRecord;
        isImproved = true;
      }
      relevantScenarioFac = facS1 ? (facS1.name || facS1.shortName) : null;
      relevantScenarioDist = dS1;
    } else if (candidateTier === 'REFERRAL') {
      relevantBaselineFac = nearestR0.facility ? (nearestR0.facility.name || nearestR0.facility.shortName) : null;
      relevantBaselineDist = dR0;

      if (distToCandidate < dR0) {
        dR1 = distToCandidate;
        facR1 = candidateRecord;
        isImproved = true;
      }
      relevantScenarioFac = facR1 ? (facR1.name || facR1.shortName) : null;
      relevantScenarioDist = dR1;
    }

    // Scenario access scores
    // Note: If candidateTier is REFERRAL, dP1 === dP0 and dS1 === dS0,
    // so P1 === P0, S1 === S0, cai1 === cai0, and pwad1 === pwad0.
    const P1 = calculateAccessScore(dP1, PRIMARY_RADIUS_KM);
    const S1 = calculateAccessScore(dS1, SECONDARY_RADIUS_KM);
    const cai1 = calculateCAI(P1, S1);
    const pwad1 = calculatePWAD(population, cai1);

    sumCAI1 += cai1;
    sumPWAD1 += pwad1;

    const caiImprovement = Math.max(0, cai1 - cai0);
    const pwadReduction = Math.max(0, pwad0 - pwad1);

    if (isImproved) {
      affectedVillages.push({
        id: v.id,
        villageId: v.id,
        villageCode: v.villageCode,
        name: v.name,
        villageName: v.name,
        subdistrict: v.subdistrict || v.district || '',
        lat: v.lat,
        latitude: v.lat,
        lng: v.lng,
        longitude: v.lng,
        population,
        baselineCAI: cai0,
        scenarioCAI: cai1,
        caiImprovement,
        baselinePWAD: pwad0,
        scenarioPWAD: pwad1,
        pwadReduction,
        baselineFacility: relevantBaselineFac,
        baselineNearestFacility: relevantBaselineFac,
        scenarioFacility: relevantScenarioFac,
        scenarioNearestFacility: relevantScenarioFac,
        baselineDistance: isFinite(relevantBaselineDist) ? relevantBaselineDist : null,
        baselineDistanceKm: isFinite(relevantBaselineDist) ? relevantBaselineDist : null,
        scenarioDistance: isFinite(relevantScenarioDist) ? relevantScenarioDist : null,
        scenarioDistanceKm: isFinite(relevantScenarioDist) ? relevantScenarioDist : null,
        distanceReductionKm: isFinite(relevantBaselineDist) ? (relevantBaselineDist - relevantScenarioDist) : null,
        tier: candidateTier
      });
    }
  }

  // 4. District-wide summary calculations
  const meanCAI0 = validVillageCount > 0 ? sumCAI0 / validVillageCount : 0;
  const meanCAI1 = validVillageCount > 0 ? sumCAI1 / validVillageCount : 0;
  const totalPWADReduction = Math.max(0, sumPWAD0 - sumPWAD1);
  const pwadReductionPercent = sumPWAD0 > 0 ? (totalPWADReduction / sumPWAD0) * 100 : 0;
  const meanCAIImprovement = Math.max(0, meanCAI1 - meanCAI0);
  const populationAffected = affectedVillages.reduce((sum, v) => sum + (v.population || 0), 0);

  // Sort affected settlements descending by improvement
  affectedVillages.sort((a, b) => {
    if (candidateTier === 'REFERRAL') {
      return (b.distanceReductionKm || 0) - (a.distanceReductionKm || 0);
    }
    return (b.caiImprovement - a.caiImprovement) || (b.pwadReduction - a.pwadReduction);
  });

  return {
    candidateFacility: candidateRecord,
    before: {
      meanCAI: meanCAI0,
      totalPWAD: sumPWAD0
    },
    after: {
      meanCAI: meanCAI1,
      totalPWAD: sumPWAD1
    },
    improvement: {
      meanCAIImprovement,
      totalPWADReduction,
      pwadReductionPercent,
      villagesImproved: affectedVillages.length,
      populationAffected
    },
    affectedVillages
  };
}

export default runFacilityScenario;
