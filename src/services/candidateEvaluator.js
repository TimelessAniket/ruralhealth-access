/**
 * RuralHealth Access — Candidate Evaluator (Phase 2)
 *
 * Deterministic, pure JavaScript candidate location evaluation engine.
 * Evaluates multiple existing village locations as hypothetical facility locations
 * without modifying baseline datasets, altering the mathematical model, or mutating input arrays.
 *
 * Reuses the Phase 1 scenario engine: runFacilityScenario() from './scenarioEngine.js'.
 */

import {
  runFacilityScenario,
  getFacilityTier,
  FACILITY_TIERS
} from './scenarioEngine.js';

// Supported sorting objectives for candidate ranking
export const EVALUATION_OBJECTIVES = Object.freeze({
  PWAD_REDUCTION: 'pwadReduction',
  MEAN_CAI_IMPROVEMENT: 'meanCAIImprovement',
  POPULATION_AFFECTED: 'populationAffected',
  VILLAGES_IMPROVED: 'villagesImproved'
});

/**
 * Normalizes an objective key to one of the supported canonical objectives.
 * Defaults to 'pwadReduction'.
 *
 * @param {string} objective - User-selected objective string
 * @returns {'pwadReduction' | 'meanCAIImprovement' | 'populationAffected' | 'villagesImproved'}
 */
export function normalizeObjective(objective) {
  if (!objective || typeof objective !== 'string') {
    return EVALUATION_OBJECTIVES.PWAD_REDUCTION;
  }
  const norm = objective.trim().toLowerCase().replace(/[-_]/g, '');
  if (norm.includes('cai')) {
    return EVALUATION_OBJECTIVES.MEAN_CAI_IMPROVEMENT;
  }
  if (norm.includes('pop') || norm.includes('affected')) {
    return EVALUATION_OBJECTIVES.POPULATION_AFFECTED;
  }
  if (norm.includes('villages') || norm.includes('improved')) {
    return EVALUATION_OBJECTIVES.VILLAGES_IMPROVED;
  }
  return EVALUATION_OBJECTIVES.PWAD_REDUCTION;
}

/**
 * Sorts evaluated candidate results deterministically by a selected objective in descending order.
 * Applies secondary and tertiary metric tie-breakers, plus a final deterministic tie-breaker on candidateVillageId.
 *
 * @param {Array<object>} candidates - Array of candidate evaluation result objects
 * @param {string} objective - One of EVALUATION_OBJECTIVES
 * @returns {Array<object>} New sorted array of candidate evaluation results
 */
export function sortCandidatesByObjective(candidates, objective = EVALUATION_OBJECTIVES.PWAD_REDUCTION) {
  if (!Array.isArray(candidates)) return [];
  const normalizedObjective = normalizeObjective(objective);

  return [...candidates].sort((a, b) => {
    let diff = 0;
    switch (normalizedObjective) {
      case EVALUATION_OBJECTIVES.PWAD_REDUCTION:
        diff = b.impact.totalPWADReduction - a.impact.totalPWADReduction;
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.meanCAIImprovement - a.impact.meanCAIImprovement;
        }
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.populationAffected - a.impact.populationAffected;
        }
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.villagesImproved - a.impact.villagesImproved;
        }
        break;

      case EVALUATION_OBJECTIVES.MEAN_CAI_IMPROVEMENT:
        diff = b.impact.meanCAIImprovement - a.impact.meanCAIImprovement;
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.totalPWADReduction - a.impact.totalPWADReduction;
        }
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.populationAffected - a.impact.populationAffected;
        }
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.villagesImproved - a.impact.villagesImproved;
        }
        break;

      case EVALUATION_OBJECTIVES.POPULATION_AFFECTED:
        diff = b.impact.populationAffected - a.impact.populationAffected;
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.totalPWADReduction - a.impact.totalPWADReduction;
        }
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.meanCAIImprovement - a.impact.meanCAIImprovement;
        }
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.villagesImproved - a.impact.villagesImproved;
        }
        break;

      case EVALUATION_OBJECTIVES.VILLAGES_IMPROVED:
        diff = b.impact.villagesImproved - a.impact.villagesImproved;
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.totalPWADReduction - a.impact.totalPWADReduction;
        }
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.populationAffected - a.impact.populationAffected;
        }
        if (Math.abs(diff) < 1e-9) {
          diff = b.impact.meanCAIImprovement - a.impact.meanCAIImprovement;
        }
        break;

      default:
        diff = b.impact.totalPWADReduction - a.impact.totalPWADReduction;
        break;
    }

    // Deterministic final tie-breaker: candidateVillageId ascending
    if (Math.abs(diff) < 1e-9) {
      return String(a.candidateVillageId).localeCompare(String(b.candidateVillageId));
    }
    return diff;
  });
}

/**
 * Evaluates a list of candidate village locations as hypothetical facility locations.
 *
 * For every candidate village:
 * - Uses the village's existing coordinates.
 * - Constructs a temporary hypothetical facility in memory.
 * - Runs runFacilityScenario() without mutating baseline datasets.
 * - Collects before/after metrics and impact deltas.
 * - Returns a ranked array sorted by the specified objective.
 *
 * @param {object} params
 * @param {Array<object>} params.villages - Existing dataset villages
 * @param {Array<object>} params.facilities - Existing dataset facilities
 * @param {Array<object|string>} params.candidateVillages - Array of village objects or village IDs
 * @param {string} params.facilityType - Target facility type (e.g. 'Primary Health Center', 'Rural Hospital', etc.)
 * @param {object} [params.options={}] - Options object: { objective, includeAffectedVillages }
 * @returns {Array<object>} Deterministic array of candidate evaluation results with ranking metadata
 */
export function evaluateCandidateLocations({
  villages,
  facilities,
  candidateVillages,
  facilityType,
  options = {}
}) {
  // 1. Defensive parameter validation
  if (!Array.isArray(villages) || villages.length === 0) {
    throw new Error('villages parameter must be a non-empty array.');
  }
  if (!Array.isArray(facilities)) {
    throw new Error('facilities parameter must be an array.');
  }
  if (!Array.isArray(candidateVillages) || candidateVillages.length === 0) {
    throw new Error('candidateVillages parameter must be a non-empty array.');
  }
  if (!facilityType || typeof facilityType !== 'string') {
    throw new Error('facilityType parameter is required and must be a string.');
  }

  const tier = getFacilityTier(facilityType);
  if (!tier) {
    throw new Error(
      `Invalid facility type: "${facilityType}". Must match a valid Primary, Secondary, or Referral tier.`
    );
  }

  // 2. Build index of valid dataset villages for verification and lookup
  // Ensures candidate locations strictly exist in the validated dataset
  const villageMap = new Map();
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
      villageMap.set(v.id, v);
    }
  }

  // 3. Filter and resolve candidate villages
  // Strictly disallows fabricated coordinates; candidates must be present in the dataset
  const resolvedCandidates = [];
  const seenCandidateIds = new Set();

  for (let i = 0; i < candidateVillages.length; i++) {
    const item = candidateVillages[i];
    let village = null;

    if (typeof item === 'string') {
      village = villageMap.get(item);
    } else if (item && typeof item === 'object') {
      const candidateId = item.id;
      if (typeof candidateId === 'string' && villageMap.has(candidateId)) {
        village = villageMap.get(candidateId);
      } else if (
        typeof item.lat === 'number' &&
        typeof item.lng === 'number' &&
        !isNaN(item.lat) &&
        !isNaN(item.lng)
      ) {
        // Fallback: verify coordinates correspond to an existing village in the dataset
        for (const validV of villageMap.values()) {
          if (
            Math.abs(validV.lat - item.lat) < 1e-7 &&
            Math.abs(validV.lng - item.lng) < 1e-7
          ) {
            village = validV;
            break;
          }
        }
      }
    }

    if (!village) {
      // Skip candidate if not present in dataset or coordinates missing
      continue;
    }

    // Defensive check for population data where demographic metrics are evaluated
    const population = typeof village.population === 'number' && !isNaN(village.population)
      ? village.population
      : 0;

    if (seenCandidateIds.has(village.id)) {
      // Prevent duplicate evaluation of the exact same settlement in one run
      continue;
    }
    seenCandidateIds.add(village.id);

    resolvedCandidates.push({
      village,
      population
    });
  }

  if (resolvedCandidates.length === 0) {
    throw new Error('No valid candidate villages found meeting coordinate and dataset presence criteria.');
  }

  // 4. Run scenario simulation for each candidate village location
  const evaluationResults = [];

  for (let i = 0; i < resolvedCandidates.length; i++) {
    const { village } = resolvedCandidates[i];

    // Construct hypothetical in-memory candidate facility
    const candidateFacility = {
      id: `candidate-${village.id}`,
      name: `Proposed ${facilityType} at ${village.name}`,
      type: facilityType,
      lat: village.lat,
      lng: village.lng
    };

    // Execute pure in-memory scenario
    const scenarioResult = runFacilityScenario({
      villages,
      facilities,
      candidateFacility
    });

    const candidateEntry = {
      candidateVillageId: village.id,
      candidateVillageName: village.name,
      subdistrict: village.subdistrict || village.district || '',
      lat: village.lat,
      lng: village.lng,
      population: village.population || 0,
      facilityType,
      tier,

      baseline: {
        meanCAI: scenarioResult.before.meanCAI,
        totalPWAD: scenarioResult.before.totalPWAD
      },

      scenario: {
        meanCAI: scenarioResult.after.meanCAI,
        totalPWAD: scenarioResult.after.totalPWAD
      },

      impact: {
        meanCAIImprovement: scenarioResult.improvement.meanCAIImprovement,
        totalPWADReduction: scenarioResult.improvement.totalPWADReduction,
        pwadReductionPercent: scenarioResult.improvement.pwadReductionPercent,
        villagesImproved: scenarioResult.improvement.villagesImproved,
        populationAffected: scenarioResult.improvement.populationAffected
      }
    };

    // If referral tier, report referral-distance improved settlements count explicitly
    if (tier === 'REFERRAL') {
      candidateEntry.impact.referralVillagesImproved = scenarioResult.affectedVillages.length;
    }

    // Include affected settlements detail if explicitly requested in options
    if (options.includeAffectedVillages) {
      candidateEntry.affectedVillages = scenarioResult.affectedVillages;
    }

    evaluationResults.push(candidateEntry);
  }

  // 5. Deterministic sorting based on selected objective
  const objective = normalizeObjective(options.objective || options.sortBy);
  const sortedCandidates = sortCandidatesByObjective(evaluationResults, objective);

  // 6. Assign sequential rankings (1-indexed)
  for (let i = 0; i < sortedCandidates.length; i++) {
    sortedCandidates[i].rank = i + 1;
    sortedCandidates[i].rankingObjective = objective;
  }

  // Attach metadata properties to the returned array for convenience
  sortedCandidates.rankingObjective = objective;
  sortedCandidates.facilityType = facilityType;
  sortedCandidates.tier = tier;
  sortedCandidates.candidatesEvaluated = sortedCandidates.length;
  sortedCandidates.highestImpactCandidate = sortedCandidates.length > 0 ? sortedCandidates[0] : null;

  return sortedCandidates;
}

export default evaluateCandidateLocations;
