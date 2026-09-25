/**
 * RuralHealth Access — Facility Optimizer (Phase 3)
 *
 * Deterministic, pure JavaScript greedy marginal-gain facility location optimizer.
 * Optimizes single-facility and multi-facility placement scenarios based on objective gain:
 * - "pwadReduction" (Population-Weighted Access Deficit reduction)
 * - "meanCAIImprovement" (Core Accessibility Index mean improvement)
 * - "populationAffected" (Benefited catchment population)
 * - "villagesImproved" (Count of settlements with improved access)
 *
 * Implements strict greedy marginal gain:
 * Iteration 1: Evaluates candidates against baseline facilities.
 * Iteration 2+: Evaluates remaining candidates against baseline + previously selected candidates.
 *
 * Does NOT mutate baseline datasets, fabricate coordinates, or alter the accessibility model.
 */

import {
  runFacilityScenario,
  getFacilityTier,
  haversineKm,
  calculateAccessScore,
  calculateCAI,
  calculatePWAD,
  PRIMARY_RADIUS_KM,
  SECONDARY_RADIUS_KM
} from './scenarioEngine.js';

import {
  EVALUATION_OBJECTIVES,
  normalizeObjective
} from './candidateEvaluator.js';

/**
 * Returns a clean short code for hypothetical facility naming
 *
 * @param {string} facilityType
 * @param {string} tier
 * @returns {string}
 */
function getFacilityShortCode(facilityType, tier) {
  if (!facilityType) return 'FAC';
  const norm = facilityType.trim().toLowerCase();
  if (norm.includes('primary') || norm.includes('phc')) return 'PHC';
  if (norm.includes('rural')) return 'RH';
  if (norm.includes('community') || norm.includes('chc')) return 'CHC';
  if (norm.includes('sub district') || norm.includes('sub-district') || norm.includes('sdh')) return 'SDH';
  if (norm.includes('district') || norm.includes('dh')) return 'DH';
  if (norm.includes('general')) return 'GH';
  return tier === 'PRIMARY' ? 'PHC' : (tier === 'SECONDARY' ? 'RH' : 'SDH');
}

/**
 * Evaluates marginal gain of a candidate location against current village states
 *
 * @param {object} candidate - Candidate village { id, name, subdistrict, lat, lng, population }
 * @param {Array<object>} villageStates - Current state of all valid villages
 * @param {'PRIMARY' | 'SECONDARY' | 'REFERRAL'} tier - Facility tier
 * @param {string} objective - Canonical objective
 * @returns {object} Evaluation metrics including marginalGain, totalDeltaPWAD, totalDeltaCAI, etc.
 */
function evaluateCandidateMarginalGain(candidate, villageStates, tier, objective) {
  let villagesImproved = 0;
  let populationAffected = 0;
  let totalDeltaCAI = 0;
  let totalDeltaPWAD = 0;

  for (let i = 0; i < villageStates.length; i++) {
    const vs = villageStates[i];
    const dist = haversineKm(vs.lat, vs.lng, candidate.lat, candidate.lng);

    if (tier === 'PRIMARY') {
      if (dist < vs.nearestPrimaryDistance) {
        villagesImproved++;
        populationAffected += vs.population;
        const Pnew = calculateAccessScore(dist, PRIMARY_RADIUS_KM);
        const cainew = calculateCAI(Pnew, vs.S);
        const pwadnew = calculatePWAD(vs.population, cainew);
        totalDeltaCAI += (cainew - vs.cai);
        totalDeltaPWAD += (vs.pwad - pwadnew);
      }
    } else if (tier === 'SECONDARY') {
      if (dist < vs.nearestSecondaryDistance) {
        villagesImproved++;
        populationAffected += vs.population;
        const Snew = calculateAccessScore(dist, SECONDARY_RADIUS_KM);
        const cainew = calculateCAI(vs.P, Snew);
        const pwadnew = calculatePWAD(vs.population, cainew);
        totalDeltaCAI += (cainew - vs.cai);
        totalDeltaPWAD += (vs.pwad - pwadnew);
      }
    } else if (tier === 'REFERRAL') {
      // Under Buldhana v0.3 model, referral facilities affect referral distance only,
      // and strictly DO NOT alter CAI or PWAD.
      if (dist < vs.nearestReferralDistance) {
        villagesImproved++;
        populationAffected += vs.population;
      }
    }
  }

  const meanCAIImprovement = villageStates.length > 0 ? totalDeltaCAI / villageStates.length : 0;
  const totalPWADReduction = totalDeltaPWAD;

  let marginalGain = 0;
  switch (objective) {
    case EVALUATION_OBJECTIVES.PWAD_REDUCTION:
      marginalGain = totalPWADReduction;
      break;
    case EVALUATION_OBJECTIVES.MEAN_CAI_IMPROVEMENT:
      marginalGain = meanCAIImprovement;
      break;
    case EVALUATION_OBJECTIVES.POPULATION_AFFECTED:
      marginalGain = populationAffected;
      break;
    case EVALUATION_OBJECTIVES.VILLAGES_IMPROVED:
      marginalGain = villagesImproved;
      break;
    default:
      marginalGain = totalPWADReduction;
      break;
  }

  return {
    candidateVillageId: candidate.id,
    candidateVillageName: candidate.name,
    subdistrict: candidate.subdistrict,
    lat: candidate.lat,
    lng: candidate.lng,
    population: candidate.population,
    marginalGain,
    meanCAIImprovement,
    totalPWADReduction,
    villagesImproved,
    populationAffected
  };
}

/**
 * Optimizes facility locations using greedy marginal gain.
 *
 * For numberOfFacilities = 1:
 * - Evaluates all eligible candidate villages against baseline facilities.
 * - Selects the candidate producing the highest objective gain.
 *
 * For numberOfFacilities > 1:
 * - Iteratively evaluates remaining candidates against baseline + previously selected hypothetical facilities.
 * - In each iteration, greedily selects the candidate producing the maximum marginal gain.
 * - Terminates when requested count is reached or no remaining candidate produces positive gain.
 *
 * @param {object} params
 * @param {Array<object>} params.villages - Existing dataset villages
 * @param {Array<object>} params.facilities - Existing dataset facilities
 * @param {Array<object|string>} [params.candidateVillages] - Optional candidate subset (defaults to all valid villages)
 * @param {string} params.facilityType - Target facility type (e.g. 'Primary Health Center', 'Rural Hospital', etc.)
 * @param {number} [params.numberOfFacilities=1] - Number of facilities to optimize
 * @param {string} [params.objective='pwadReduction'] - One of EVALUATION_OBJECTIVES
 * @param {object} [params.options={}] - Options { includeTrace, includeAffectedVillages }
 * @returns {object} Optimization outcome summary, selected candidates per iteration, and trace.
 */
export function optimizeFacilityLocations({
  villages,
  facilities,
  candidateVillages,
  facilityType,
  numberOfFacilities = 1,
  objective = EVALUATION_OBJECTIVES.PWAD_REDUCTION,
  options = {}
}) {
  // 1. Defensive parameter validation
  if (!Array.isArray(villages) || villages.length === 0) {
    throw new Error('villages parameter must be a non-empty array.');
  }
  if (!Array.isArray(facilities)) {
    throw new Error('facilities parameter must be an array.');
  }
  if (!facilityType || typeof facilityType !== 'string') {
    throw new Error('facilityType parameter is required and must be a string.');
  }

  const requestedFacilityCount = Math.max(1, Math.floor(Number(numberOfFacilities) || 1));
  const canonicalObjective = normalizeObjective(objective);

  const tier = getFacilityTier(facilityType);
  if (!tier) {
    throw new Error(
      `Invalid facility type: "${facilityType}". Must match a valid Primary, Secondary, or Referral tier.`
    );
  }

  // 2. Index valid dataset villages (ensures no fabricated coordinates are processed)
  const validVillageMap = new Map();
  const validVillages = [];

  for (let i = 0; i < villages.length; i++) {
    const v = villages[i];
    if (
      v &&
      typeof v.id === 'string' &&
      typeof v.lat === 'number' &&
      typeof v.lng === 'number' &&
      !isNaN(v.lat) &&
      !isNaN(v.lng)
    ) {
      validVillageMap.set(v.id, v);
      validVillages.push(v);
    }
  }

  if (validVillages.length === 0) {
    throw new Error('No coordinate-valid villages found in dataset.');
  }

  // 3. Resolve eligible candidate pool
  let eligibleCandidates = [];
  if (Array.isArray(candidateVillages) && candidateVillages.length > 0) {
    const seenCandidateIds = new Set();
    for (let i = 0; i < candidateVillages.length; i++) {
      const item = candidateVillages[i];
      let v = null;
      if (typeof item === 'string') {
        v = validVillageMap.get(item);
      } else if (item && typeof item === 'object') {
        if (typeof item.id === 'string' && validVillageMap.has(item.id)) {
          v = validVillageMap.get(item.id);
        } else if (typeof item.lat === 'number' && typeof item.lng === 'number') {
          for (const validV of validVillages) {
            if (Math.abs(validV.lat - item.lat) < 1e-7 && Math.abs(validV.lng - item.lng) < 1e-7) {
              v = validV;
              break;
            }
          }
        }
      }

      if (v && !seenCandidateIds.has(v.id)) {
        seenCandidateIds.add(v.id);
        eligibleCandidates.push({
          id: v.id,
          name: v.name,
          subdistrict: v.subdistrict || v.district || '',
          lat: v.lat,
          lng: v.lng,
          population: (typeof v.population === 'number' && !isNaN(v.population) && v.population > 0)
            ? v.population
            : 0
        });
      }
    }
  } else {
    // Default to all coordinate-valid villages in the district
    eligibleCandidates = validVillages.map(v => ({
      id: v.id,
      name: v.name,
      subdistrict: v.subdistrict || v.district || '',
      lat: v.lat,
      lng: v.lng,
      population: (typeof v.population === 'number' && !isNaN(v.population) && v.population > 0)
        ? v.population
        : 0
    }));
  }

  if (eligibleCandidates.length === 0) {
    throw new Error('No eligible candidate villages available for optimization.');
  }

  // 4. Categorize baseline facilities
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

  // 5. Initialize current village states from baseline facilities
  const villageStates = validVillages.map(v => {
    let minDP = Infinity;
    let nearestPFac = null;
    for (let f = 0; f < primaryFacilities.length; f++) {
      const fac = primaryFacilities[f];
      const d = haversineKm(v.lat, v.lng, fac.lat, fac.lng);
      if (d < minDP) {
        minDP = d;
        nearestPFac = fac.name || fac.shortName || null;
      }
    }

    let minDS = Infinity;
    let nearestSFac = null;
    for (let f = 0; f < secondaryFacilities.length; f++) {
      const fac = secondaryFacilities[f];
      const d = haversineKm(v.lat, v.lng, fac.lat, fac.lng);
      if (d < minDS) {
        minDS = d;
        nearestSFac = fac.name || fac.shortName || null;
      }
    }

    let minDR = Infinity;
    let nearestRFac = null;
    for (let f = 0; f < referralFacilities.length; f++) {
      const fac = referralFacilities[f];
      const d = haversineKm(v.lat, v.lng, fac.lat, fac.lng);
      if (d < minDR) {
        minDR = d;
        nearestRFac = fac.name || fac.shortName || null;
      }
    }

    const population = (typeof v.population === 'number' && !isNaN(v.population) && v.population > 0)
      ? v.population
      : 0;

    const P = calculateAccessScore(minDP, PRIMARY_RADIUS_KM);
    const S = calculateAccessScore(minDS, SECONDARY_RADIUS_KM);
    const cai = calculateCAI(P, S);
    const pwad = calculatePWAD(population, cai);

    return {
      id: v.id,
      villageCode: v.villageCode,
      name: v.name,
      subdistrict: v.subdistrict || v.district || '',
      lat: v.lat,
      lng: v.lng,
      population,
      nearestPrimaryDistance: minDP,
      nearestPrimaryFacility: nearestPFac,
      nearestSecondaryDistance: minDS,
      nearestSecondaryFacility: nearestSFac,
      nearestReferralDistance: minDR,
      nearestReferralFacility: nearestRFac,
      P,
      S,
      cai,
      pwad
    };
  });

  const initialMeanCAI = villageStates.reduce((sum, v) => sum + v.cai, 0) / villageStates.length;
  const initialTotalPWAD = villageStates.reduce((sum, v) => sum + v.pwad, 0);

  let currentMeanCAI = initialMeanCAI;
  let currentTotalPWAD = initialTotalPWAD;

  // 6. Handle referral tier rule:
  // Under the Buldhana model, referral facilities do not improve CAI/PWAD.
  // If the user requested pwadReduction or meanCAIImprovement for a referral facility,
  // explicitly note that marginal gain is 0 under the mathematical model.
  if (
    tier === 'REFERRAL' &&
    (canonicalObjective === EVALUATION_OBJECTIVES.PWAD_REDUCTION ||
     canonicalObjective === EVALUATION_OBJECTIVES.MEAN_CAI_IMPROVEMENT)
  ) {
    return {
      facilityType,
      objective: canonicalObjective,
      tier,
      requestedFacilityCount,
      selectedFacilityCount: 0,
      baseline: {
        meanCAI: initialMeanCAI,
        totalPWAD: initialTotalPWAD
      },
      final: {
        meanCAI: initialMeanCAI,
        totalPWAD: initialTotalPWAD
      },
      totalImprovement: {
        meanCAIImprovement: 0,
        totalPWADReduction: 0,
        pwadReductionPercent: 0
      },
      selectedCandidates: [],
      iterationTrace: [],
      note: `Under the Buldhana accessibility model, referral facilities do not contribute to Core Accessibility Index (CAI) or PWAD. Objective gain is 0 for all candidates under "${canonicalObjective}". To optimize referral facility locations, select "villagesImproved" or "populationAffected" to target settlements gaining closer referral access.`
    };
  }

  // 7. Multi-facility greedy optimization loop
  const selectedCandidates = [];
  const iterationTrace = [];
  const selectedCoordinates = [];
  const shortCode = getFacilityShortCode(facilityType, tier);

  let remainingCandidates = [...eligibleCandidates];

  for (let iteration = 1; iteration <= requestedFacilityCount; iteration++) {
    if (remainingCandidates.length === 0) {
      break;
    }

    // Evaluate all remaining candidate locations
    const candidateEvaluations = [];
    for (let c = 0; c < remainingCandidates.length; c++) {
      const candidate = remainingCandidates[c];
      const evaluation = evaluateCandidateMarginalGain(candidate, villageStates, tier, canonicalObjective);
      candidateEvaluations.push(evaluation);
    }

    // Deterministic sorting based on marginal gain and tie-breakers
    candidateEvaluations.sort((a, b) => {
      let diff = b.marginalGain - a.marginalGain;
      if (Math.abs(diff) < 1e-9) {
        // Secondary tie-breaker depending on objective
        if (canonicalObjective === EVALUATION_OBJECTIVES.PWAD_REDUCTION) {
          diff = b.meanCAIImprovement - a.meanCAIImprovement;
        } else if (canonicalObjective === EVALUATION_OBJECTIVES.MEAN_CAI_IMPROVEMENT) {
          diff = b.totalPWADReduction - a.totalPWADReduction;
        } else {
          diff = b.totalPWADReduction - a.totalPWADReduction;
        }
      }
      if (Math.abs(diff) < 1e-9) {
        diff = b.populationAffected - a.populationAffected;
      }
      if (Math.abs(diff) < 1e-9) {
        diff = b.villagesImproved - a.villagesImproved;
      }
      // Final deterministic tie-breaker on candidateVillageId
      if (Math.abs(diff) < 1e-9) {
        return String(a.candidateVillageId).localeCompare(String(b.candidateVillageId));
      }
      return diff;
    });

    const bestCandidate = candidateEvaluations[0];

    // If no candidate produces positive gain, terminate greedy loop
    if (!bestCandidate || bestCandidate.marginalGain <= 0) {
      break;
    }

    // Capture trace summary for this iteration (compact top 5)
    iterationTrace.push({
      iteration,
      candidatesEvaluated: candidateEvaluations.length,
      selectedCandidateVillageId: bestCandidate.candidateVillageId,
      selectedCandidateVillageName: bestCandidate.candidateVillageName,
      marginalGain: bestCandidate.marginalGain,
      topCandidates: candidateEvaluations.slice(0, 5).map(c => ({
        candidateVillageId: c.candidateVillageId,
        candidateVillageName: c.candidateVillageName,
        subdistrict: c.subdistrict,
        marginalGain: c.marginalGain
      }))
    });

    // Create temporary hypothetical facility in memory
    const facilityId = `scenario-${shortCode}-${String(iteration).padStart(3, '0')}`;
    const facilityName = `Model-Generated ${facilityType} #${iteration} at ${bestCandidate.candidateVillageName}`;

    const beforeIterationMeanCAI = currentMeanCAI;
    const beforeIterationTotalPWAD = currentTotalPWAD;

    // Apply the winning candidate to update the current village states for the next iteration
    for (let i = 0; i < villageStates.length; i++) {
      const vs = villageStates[i];
      const dist = haversineKm(vs.lat, vs.lng, bestCandidate.lat, bestCandidate.lng);

      if (tier === 'PRIMARY') {
        if (dist < vs.nearestPrimaryDistance) {
          vs.nearestPrimaryDistance = dist;
          vs.nearestPrimaryFacility = facilityName;
          vs.P = calculateAccessScore(dist, PRIMARY_RADIUS_KM);
          vs.cai = calculateCAI(vs.P, vs.S);
          vs.pwad = calculatePWAD(vs.population, vs.cai);
        }
      } else if (tier === 'SECONDARY') {
        if (dist < vs.nearestSecondaryDistance) {
          vs.nearestSecondaryDistance = dist;
          vs.nearestSecondaryFacility = facilityName;
          vs.S = calculateAccessScore(dist, SECONDARY_RADIUS_KM);
          vs.cai = calculateCAI(vs.P, vs.S);
          vs.pwad = calculatePWAD(vs.population, vs.cai);
        }
      } else if (tier === 'REFERRAL') {
        if (dist < vs.nearestReferralDistance) {
          vs.nearestReferralDistance = dist;
          vs.nearestReferralFacility = facilityName;
        }
      }
    }

    // Recalculate global metrics after applying the new hypothetical facility
    currentMeanCAI = villageStates.reduce((sum, v) => sum + v.cai, 0) / villageStates.length;
    currentTotalPWAD = villageStates.reduce((sum, v) => sum + v.pwad, 0);

    const iterationPWADReduction = Math.max(0, beforeIterationTotalPWAD - currentTotalPWAD);
    const iterationCAIImprovement = Math.max(0, currentMeanCAI - beforeIterationMeanCAI);

    const candidateRecord = {
      iteration,
      candidateVillageId: bestCandidate.candidateVillageId,
      candidateVillageName: bestCandidate.candidateVillageName,
      subdistrict: bestCandidate.subdistrict,
      lat: bestCandidate.lat,
      lng: bestCandidate.lng,
      population: bestCandidate.population,
      facilityId,
      facilityName,
      facilityType,
      tier,
      objective: canonicalObjective,
      marginalGain: bestCandidate.marginalGain,

      before: {
        meanCAI: beforeIterationMeanCAI,
        totalPWAD: beforeIterationTotalPWAD
      },

      after: {
        meanCAI: currentMeanCAI,
        totalPWAD: currentTotalPWAD
      },

      impact: {
        meanCAIImprovement: iterationCAIImprovement,
        totalPWADReduction: iterationPWADReduction,
        pwadReductionPercent: beforeIterationTotalPWAD > 0
          ? (iterationPWADReduction / beforeIterationTotalPWAD) * 100
          : 0,
        villagesImproved: bestCandidate.villagesImproved,
        populationAffected: bestCandidate.populationAffected
      }
    };

    if (tier === 'REFERRAL') {
      candidateRecord.impact.referralVillagesImproved = bestCandidate.villagesImproved;
    }

    selectedCandidates.push(candidateRecord);
    selectedCoordinates.push({ lat: bestCandidate.lat, lng: bestCandidate.lng });

    // Exclude selected candidate and any candidate sharing the identical physical coordinates
    remainingCandidates = remainingCandidates.filter(c => {
      if (c.id === bestCandidate.candidateVillageId) return false;
      const isSameLocation = selectedCoordinates.some(coord =>
        Math.abs(coord.lat - c.lat) < 1e-7 && Math.abs(coord.lng - c.lng) < 1e-7
      );
      return !isSameLocation;
    });
  }

  const totalMeanCAIImprovement = Math.max(0, currentMeanCAI - initialMeanCAI);
  const totalPWADReduction = Math.max(0, initialTotalPWAD - currentTotalPWAD);
  const totalPWADReductionPercent = initialTotalPWAD > 0
    ? (totalPWADReduction / initialTotalPWAD) * 100
    : 0;

  return {
    facilityType,
    objective: canonicalObjective,
    tier,
    requestedFacilityCount,
    selectedFacilityCount: selectedCandidates.length,

    baseline: {
      meanCAI: initialMeanCAI,
      totalPWAD: initialTotalPWAD
    },

    final: {
      meanCAI: currentMeanCAI,
      totalPWAD: currentTotalPWAD
    },

    totalImprovement: {
      meanCAIImprovement: totalMeanCAIImprovement,
      totalPWADReduction,
      pwadReductionPercent: totalPWADReductionPercent
    },

    selectedCandidates,
    iterationTrace
  };
}

export default optimizeFacilityLocations;
