/**
 * Waste Factor Calculator
 * Helps determine appropriate waste factors based on roof complexity
 */

/**
 * Recommended waste factors based on roof complexity
 */
const WASTE_FACTORS = {
  simple: {
    factor: 0.05,
    description: 'Simple gable roof with few or no breaks'
  },
  moderate: {
    factor: 0.10,
    description: 'Standard roof with some valleys, hips, or dormers'
  },
  complex: {
    factor: 0.15,
    description: 'Complex roof with multiple valleys, hips, dormers, and breaks'
  },
  veryComplex: {
    factor: 0.20,
    description: 'Very complex roof with steep pitch, many angles, or turrets'
  }
};

/**
 * Roof complexity scoring criteria
 */
const COMPLEXITY_CRITERIA = {
  valleys: {
    none: 0,
    few: 1,     // 1-2 valleys
    several: 2, // 3-4 valleys
    many: 3     // 5+ valleys
  },
  hips: {
    none: 0,
    few: 1,     // 1-2 hips
    several: 2, // 3-4 hips
    many: 3     // 5+ hips
  },
  dormers: {
    none: 0,
    few: 1,
    several: 2,
    many: 3
  },
  pitch: {
    low: 0,      // 1:12 to 4:12
    medium: 1,   // 5:12 to 8:12
    steep: 2,    // 9:12 to 12:12
    verySteep: 3 // 12:12+
  },
  skylights: {
    none: 0,
    few: 1,
    several: 2
  }
};

/**
 * Calculate recommended waste factor based on roof features
 * @param {object} features - Roof features
 * @param {string} features.valleys - Number of valleys ('none', 'few', 'several', 'many')
 * @param {string} features.hips - Number of hips ('none', 'few', 'several', 'many')
 * @param {string} features.dormers - Number of dormers ('none', 'few', 'several', 'many')
 * @param {string} features.pitch - Roof pitch category ('low', 'medium', 'steep', 'verySteep')
 * @param {string} features.skylights - Number of skylights ('none', 'few', 'several')
 * @returns {object} Recommended waste factor and details
 */
function calculateWasteFactor(features) {
  const {
    valleys = 'none',
    hips = 'none',
    dormers = 'none',
    pitch = 'medium',
    skylights = 'none'
  } = features || {};

  let totalScore = 0;
  const breakdown = {};

  // Calculate score for each feature
  if (COMPLEXITY_CRITERIA.valleys[valleys] !== undefined) {
    breakdown.valleys = COMPLEXITY_CRITERIA.valleys[valleys];
    totalScore += breakdown.valleys;
  }
  if (COMPLEXITY_CRITERIA.hips[hips] !== undefined) {
    breakdown.hips = COMPLEXITY_CRITERIA.hips[hips];
    totalScore += breakdown.hips;
  }
  if (COMPLEXITY_CRITERIA.dormers[dormers] !== undefined) {
    breakdown.dormers = COMPLEXITY_CRITERIA.dormers[dormers];
    totalScore += breakdown.dormers;
  }
  if (COMPLEXITY_CRITERIA.pitch[pitch] !== undefined) {
    breakdown.pitch = COMPLEXITY_CRITERIA.pitch[pitch];
    totalScore += breakdown.pitch;
  }
  if (COMPLEXITY_CRITERIA.skylights[skylights] !== undefined) {
    breakdown.skylights = COMPLEXITY_CRITERIA.skylights[skylights];
    totalScore += breakdown.skylights;
  }

  // Determine complexity level based on score
  let complexityLevel;
  let wasteFactor;

  if (totalScore <= 2) {
    complexityLevel = 'simple';
    wasteFactor = WASTE_FACTORS.simple.factor;
  } else if (totalScore <= 5) {
    complexityLevel = 'moderate';
    wasteFactor = WASTE_FACTORS.moderate.factor;
  } else if (totalScore <= 9) {
    complexityLevel = 'complex';
    wasteFactor = WASTE_FACTORS.complex.factor;
  } else {
    complexityLevel = 'veryComplex';
    wasteFactor = WASTE_FACTORS.veryComplex.factor;
  }

  return {
    wasteFactor,
    wastePercentage: wasteFactor * 100 + '%',
    complexityLevel,
    complexityDescription: WASTE_FACTORS[complexityLevel].description,
    totalScore,
    breakdown
  };
}

/**
 * Get waste factor for a known complexity level
 * @param {string} level - Complexity level
 * @returns {number} Waste factor as decimal
 */
function getWasteFactorByLevel(level) {
  if (!WASTE_FACTORS[level]) {
    throw new Error('Invalid complexity level. Use \'simple\', \'moderate\', \'complex\', or \'veryComplex\'');
  }
  return WASTE_FACTORS[level].factor;
}

/**
 * Calculate additional material needed due to waste
 * @param {number} baseAmount - Base material amount
 * @param {number} wasteFactor - Waste factor as decimal
 * @returns {object} Waste calculation details
 */
function calculateWasteAmount(baseAmount, wasteFactor) {
  if (typeof baseAmount !== 'number' || baseAmount < 0) {
    throw new Error('Base amount must be a non-negative number');
  }
  if (typeof wasteFactor !== 'number' || wasteFactor < 0 || wasteFactor > 1) {
    throw new Error('Waste factor must be a number between 0 and 1');
  }

  const wasteAmount = baseAmount * wasteFactor;
  const totalAmount = baseAmount + wasteAmount;

  return {
    baseAmount,
    wasteAmount: Math.round(wasteAmount * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    wasteFactor,
    wastePercentage: wasteFactor * 100 + '%'
  };
}

module.exports = {
  WASTE_FACTORS,
  COMPLEXITY_CRITERIA,
  calculateWasteFactor,
  getWasteFactorByLevel,
  calculateWasteAmount
};
