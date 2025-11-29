/**
 * Material Calculator
 * Calculates roofing material needs based on roof area
 */

/**
 * Standard coverage for common roofing materials
 */
const MATERIAL_COVERAGE = {
  // Shingles - bundle coverage in square feet
  threeTabShingles: {
    bundleCoverage: 33.33,  // 3 bundles per square
    description: '3-Tab Asphalt Shingles'
  },
  architecturalShingles: {
    bundleCoverage: 25,  // 4 bundles per square
    description: 'Architectural/Dimensional Shingles'
  },
  // Underlayment - roll coverage in square feet
  felt15: {
    rollCoverage: 400,
    description: '15 lb Felt Underlayment'
  },
  felt30: {
    rollCoverage: 200,
    description: '30 lb Felt Underlayment'
  },
  syntheticUnderlayment: {
    rollCoverage: 1000,
    description: 'Synthetic Underlayment'
  },
  // Ice and water shield - roll coverage
  iceWaterShield: {
    rollCoverage: 75,
    description: 'Ice and Water Shield'
  },
  // Ridge cap
  ridgeCap: {
    bundleCoverage: 25,  // linear feet per bundle
    description: 'Ridge Cap Shingles'
  },
  // Drip edge - linear feet per piece
  dripEdge: {
    pieceCoverage: 10,
    description: '10 ft Drip Edge'
  },
  // Starter strip - linear feet per bundle
  starterStrip: {
    bundleCoverage: 100,
    description: 'Starter Strip Shingles'
  }
};

/**
 * Calculate shingle bundles needed
 * @param {number} roofArea - Roof area in square feet
 * @param {string} shingleType - Type of shingle ('threeTabShingles' or 'architecturalShingles')
 * @param {number} wasteFactor - Waste factor as decimal (e.g., 0.10 for 10%)
 * @returns {object} Calculation result with bundles needed
 */
function calculateShingleBundles(roofArea, shingleType = 'architecturalShingles', wasteFactor = 0.10) {
  if (typeof roofArea !== 'number' || roofArea <= 0) {
    throw new Error('Roof area must be a positive number');
  }
  if (!MATERIAL_COVERAGE[shingleType]) {
    throw new Error('Invalid shingle type. Use \'threeTabShingles\' or \'architecturalShingles\'');
  }
  if (typeof wasteFactor !== 'number' || wasteFactor < 0 || wasteFactor > 1) {
    throw new Error('Waste factor must be a number between 0 and 1');
  }

  const coverage = MATERIAL_COVERAGE[shingleType].bundleCoverage;
  const areaWithWaste = roofArea * (1 + wasteFactor);
  const bundlesNeeded = Math.ceil(areaWithWaste / coverage);
  const squares = roofArea / 100;

  return {
    shingleType: MATERIAL_COVERAGE[shingleType].description,
    roofSquares: Math.round(squares * 100) / 100,
    bundlesNeeded,
    wasteFactor: wasteFactor * 100 + '%',
    coveragePerBundle: coverage + ' sq ft'
  };
}

/**
 * Calculate underlayment rolls needed
 * @param {number} roofArea - Roof area in square feet
 * @param {string} underlaymentType - Type of underlayment
 * @param {number} wasteFactor - Waste factor as decimal
 * @returns {object} Calculation result with rolls needed
 */
function calculateUnderlayment(roofArea, underlaymentType = 'syntheticUnderlayment', wasteFactor = 0.10) {
  if (typeof roofArea !== 'number' || roofArea <= 0) {
    throw new Error('Roof area must be a positive number');
  }
  if (!MATERIAL_COVERAGE[underlaymentType]) {
    throw new Error('Invalid underlayment type');
  }
  if (typeof wasteFactor !== 'number' || wasteFactor < 0 || wasteFactor > 1) {
    throw new Error('Waste factor must be a number between 0 and 1');
  }

  const coverage = MATERIAL_COVERAGE[underlaymentType].rollCoverage;
  const areaWithWaste = roofArea * (1 + wasteFactor);
  const rollsNeeded = Math.ceil(areaWithWaste / coverage);

  return {
    underlaymentType: MATERIAL_COVERAGE[underlaymentType].description,
    rollsNeeded,
    wasteFactor: wasteFactor * 100 + '%',
    coveragePerRoll: coverage + ' sq ft'
  };
}

/**
 * Calculate ice and water shield rolls needed
 * @param {number} eaveLength - Total length of eaves in linear feet
 * @param {number} valleyLength - Total length of valleys in linear feet
 * @param {number} width - Width of coverage needed (typically 3 feet for eaves)
 * @returns {object} Calculation result with rolls needed
 */
function calculateIceWaterShield(eaveLength, valleyLength = 0, width = 3) {
  if (typeof eaveLength !== 'number' || eaveLength < 0) {
    throw new Error('Eave length must be a non-negative number');
  }
  if (typeof valleyLength !== 'number' || valleyLength < 0) {
    throw new Error('Valley length must be a non-negative number');
  }
  if (typeof width !== 'number' || width <= 0) {
    throw new Error('Width must be a positive number');
  }

  const totalArea = (eaveLength + valleyLength) * width;
  const coverage = MATERIAL_COVERAGE.iceWaterShield.rollCoverage;
  const rollsNeeded = Math.ceil(totalArea / coverage);

  return {
    description: MATERIAL_COVERAGE.iceWaterShield.description,
    totalLinearFeet: eaveLength + valleyLength,
    rollsNeeded,
    coveragePerRoll: coverage + ' sq ft'
  };
}

/**
 * Calculate drip edge pieces needed
 * @param {number} eaveLength - Total length of eaves in linear feet
 * @param {number} rakeLength - Total length of rakes in linear feet
 * @param {number} wasteFactor - Waste factor as decimal
 * @returns {object} Calculation result with pieces needed
 */
function calculateDripEdge(eaveLength, rakeLength, wasteFactor = 0.10) {
  if (typeof eaveLength !== 'number' || eaveLength < 0) {
    throw new Error('Eave length must be a non-negative number');
  }
  if (typeof rakeLength !== 'number' || rakeLength < 0) {
    throw new Error('Rake length must be a non-negative number');
  }
  if (typeof wasteFactor !== 'number' || wasteFactor < 0 || wasteFactor > 1) {
    throw new Error('Waste factor must be a number between 0 and 1');
  }

  const totalLength = (eaveLength + rakeLength) * (1 + wasteFactor);
  const coverage = MATERIAL_COVERAGE.dripEdge.pieceCoverage;
  const piecesNeeded = Math.ceil(totalLength / coverage);

  return {
    description: MATERIAL_COVERAGE.dripEdge.description,
    totalLinearFeet: Math.round((eaveLength + rakeLength) * 100) / 100,
    piecesNeeded,
    coveragePerPiece: coverage + ' linear ft'
  };
}

/**
 * Calculate starter strip bundles needed
 * @param {number} eaveLength - Total length of eaves in linear feet
 * @param {number} rakeLength - Total length of rakes in linear feet (if starter is used on rakes)
 * @param {number} wasteFactor - Waste factor as decimal
 * @returns {object} Calculation result with bundles needed
 */
function calculateStarterStrip(eaveLength, rakeLength = 0, wasteFactor = 0.10) {
  if (typeof eaveLength !== 'number' || eaveLength < 0) {
    throw new Error('Eave length must be a non-negative number');
  }
  if (typeof rakeLength !== 'number' || rakeLength < 0) {
    throw new Error('Rake length must be a non-negative number');
  }
  if (typeof wasteFactor !== 'number' || wasteFactor < 0 || wasteFactor > 1) {
    throw new Error('Waste factor must be a number between 0 and 1');
  }

  const totalLength = (eaveLength + rakeLength) * (1 + wasteFactor);
  const coverage = MATERIAL_COVERAGE.starterStrip.bundleCoverage;
  const bundlesNeeded = Math.ceil(totalLength / coverage);

  return {
    description: MATERIAL_COVERAGE.starterStrip.description,
    totalLinearFeet: Math.round((eaveLength + rakeLength) * 100) / 100,
    bundlesNeeded,
    coveragePerBundle: coverage + ' linear ft'
  };
}

/**
 * Calculate ridge cap bundles needed
 * @param {number} ridgeLength - Total length of ridges and hips in linear feet
 * @param {number} wasteFactor - Waste factor as decimal
 * @returns {object} Calculation result with bundles needed
 */
function calculateRidgeCap(ridgeLength, wasteFactor = 0.10) {
  if (typeof ridgeLength !== 'number' || ridgeLength < 0) {
    throw new Error('Ridge length must be a non-negative number');
  }
  if (typeof wasteFactor !== 'number' || wasteFactor < 0 || wasteFactor > 1) {
    throw new Error('Waste factor must be a number between 0 and 1');
  }

  const totalLength = ridgeLength * (1 + wasteFactor);
  const coverage = MATERIAL_COVERAGE.ridgeCap.bundleCoverage;
  const bundlesNeeded = Math.ceil(totalLength / coverage);

  return {
    description: MATERIAL_COVERAGE.ridgeCap.description,
    totalLinearFeet: ridgeLength,
    bundlesNeeded,
    coveragePerBundle: coverage + ' linear ft'
  };
}

/**
 * Calculate complete material list for a roofing job
 * @param {object} params - Job parameters
 * @param {number} params.roofArea - Roof area in square feet
 * @param {number} params.eaveLength - Total eave length in linear feet
 * @param {number} params.rakeLength - Total rake length in linear feet
 * @param {number} params.ridgeLength - Total ridge/hip length in linear feet
 * @param {number} params.valleyLength - Total valley length in linear feet
 * @param {string} params.shingleType - Type of shingles
 * @param {string} params.underlaymentType - Type of underlayment
 * @param {number} params.wasteFactor - Waste factor as decimal
 * @returns {object} Complete material list
 */
function calculateMaterialList(params) {
  const {
    roofArea,
    eaveLength,
    rakeLength,
    ridgeLength,
    valleyLength = 0,
    shingleType = 'architecturalShingles',
    underlaymentType = 'syntheticUnderlayment',
    wasteFactor = 0.10
  } = params;

  return {
    shingles: calculateShingleBundles(roofArea, shingleType, wasteFactor),
    underlayment: calculateUnderlayment(roofArea, underlaymentType, wasteFactor),
    iceWaterShield: calculateIceWaterShield(eaveLength, valleyLength),
    dripEdge: calculateDripEdge(eaveLength, rakeLength, wasteFactor),
    starterStrip: calculateStarterStrip(eaveLength, rakeLength, wasteFactor),
    ridgeCap: calculateRidgeCap(ridgeLength, wasteFactor)
  };
}

module.exports = {
  MATERIAL_COVERAGE,
  calculateShingleBundles,
  calculateUnderlayment,
  calculateIceWaterShield,
  calculateDripEdge,
  calculateStarterStrip,
  calculateRidgeCap,
  calculateMaterialList
};
