/**
 * Labor Estimate Calculator
 * Calculates labor hours and costs for roofing projects
 */

/**
 * Standard labor rates and productivity factors
 */
const LABOR_RATES = {
  // Hours per square (100 sq ft) for different roof types
  productivity: {
    shingleRemoval: 0.5,      // Hours per square to tear off
    shingleInstall: 1.0,      // Hours per square to install
    underlayment: 0.25,       // Hours per square for underlayment
    flashingAndTrim: 0.15,    // Hours per square for flashing work
    cleanup: 0.25             // Hours per square for cleanup
  },
  // Modifiers for difficulty
  difficultyModifiers: {
    easy: 0.8,         // Ground level, low pitch
    standard: 1.0,     // Normal conditions
    moderate: 1.25,    // Second story, moderate pitch
    difficult: 1.5,    // Third story, steep pitch
    veryDifficult: 2.0 // Extreme conditions
  },
  // Additional time for features
  featureAdditions: {
    skylight: 2.0,      // Hours per skylight
    chimney: 3.0,       // Hours per chimney
    vent: 0.5,          // Hours per vent
    valleyLinearFt: 0.1 // Hours per linear foot of valley
  }
};

/**
 * Calculate labor hours for shingle removal (tear-off)
 * @param {number} roofSquares - Roof size in squares (100 sq ft)
 * @param {number} layers - Number of existing shingle layers
 * @param {string} difficulty - Difficulty level
 * @returns {object} Labor hour details for removal
 */
function calculateRemovalHours(roofSquares, layers = 1, difficulty = 'standard') {
  if (typeof roofSquares !== 'number' || roofSquares <= 0) {
    throw new Error('Roof squares must be a positive number');
  }
  if (typeof layers !== 'number' || layers < 1) {
    throw new Error('Layers must be at least 1');
  }
  if (!LABOR_RATES.difficultyModifiers[difficulty]) {
    throw new Error('Invalid difficulty level');
  }

  const baseHours = roofSquares * LABOR_RATES.productivity.shingleRemoval;
  const layerMultiplier = 1 + (layers - 1) * 0.5; // 50% more time per additional layer
  const difficultyMultiplier = LABOR_RATES.difficultyModifiers[difficulty];
  const totalHours = baseHours * layerMultiplier * difficultyMultiplier;

  return {
    task: 'Shingle Removal',
    roofSquares,
    layers,
    difficulty,
    baseHours: Math.round(baseHours * 100) / 100,
    totalHours: Math.round(totalHours * 100) / 100
  };
}

/**
 * Calculate labor hours for shingle installation
 * @param {number} roofSquares - Roof size in squares
 * @param {string} shingleType - Type of shingles
 * @param {string} difficulty - Difficulty level
 * @returns {object} Labor hour details for installation
 */
function calculateInstallationHours(roofSquares, shingleType = 'architectural', difficulty = 'standard') {
  if (typeof roofSquares !== 'number' || roofSquares <= 0) {
    throw new Error('Roof squares must be a positive number');
  }
  if (!LABOR_RATES.difficultyModifiers[difficulty]) {
    throw new Error('Invalid difficulty level');
  }

  const baseHours = roofSquares * LABOR_RATES.productivity.shingleInstall;
  const difficultyMultiplier = LABOR_RATES.difficultyModifiers[difficulty];
  
  // Architectural shingles take slightly longer
  const typeMultiplier = shingleType === 'architectural' ? 1.1 : 1.0;
  const totalHours = baseHours * difficultyMultiplier * typeMultiplier;

  return {
    task: 'Shingle Installation',
    roofSquares,
    shingleType,
    difficulty,
    baseHours: Math.round(baseHours * 100) / 100,
    totalHours: Math.round(totalHours * 100) / 100
  };
}

/**
 * Calculate labor hours for underlayment installation
 * @param {number} roofSquares - Roof size in squares
 * @param {string} difficulty - Difficulty level
 * @returns {object} Labor hour details
 */
function calculateUnderlaymentHours(roofSquares, difficulty = 'standard') {
  if (typeof roofSquares !== 'number' || roofSquares <= 0) {
    throw new Error('Roof squares must be a positive number');
  }
  if (!LABOR_RATES.difficultyModifiers[difficulty]) {
    throw new Error('Invalid difficulty level');
  }

  const baseHours = roofSquares * LABOR_RATES.productivity.underlayment;
  const difficultyMultiplier = LABOR_RATES.difficultyModifiers[difficulty];
  const totalHours = baseHours * difficultyMultiplier;

  return {
    task: 'Underlayment Installation',
    roofSquares,
    difficulty,
    baseHours: Math.round(baseHours * 100) / 100,
    totalHours: Math.round(totalHours * 100) / 100
  };
}

/**
 * Calculate labor hours for flashing and trim work
 * @param {number} roofSquares - Roof size in squares
 * @param {object} features - Additional features
 * @param {number} features.skylights - Number of skylights
 * @param {number} features.chimneys - Number of chimneys
 * @param {number} features.vents - Number of vents
 * @param {number} features.valleyLength - Valley length in linear feet
 * @param {string} difficulty - Difficulty level
 * @returns {object} Labor hour details
 */
function calculateFlashingHours(roofSquares, features = {}, difficulty = 'standard') {
  if (typeof roofSquares !== 'number' || roofSquares <= 0) {
    throw new Error('Roof squares must be a positive number');
  }
  if (!LABOR_RATES.difficultyModifiers[difficulty]) {
    throw new Error('Invalid difficulty level');
  }

  const { skylights = 0, chimneys = 0, vents = 0, valleyLength = 0 } = features;
  const difficultyMultiplier = LABOR_RATES.difficultyModifiers[difficulty];

  // Base flashing hours
  const baseHours = roofSquares * LABOR_RATES.productivity.flashingAndTrim;
  
  // Additional hours for features
  const skylightHours = skylights * LABOR_RATES.featureAdditions.skylight;
  const chimneyHours = chimneys * LABOR_RATES.featureAdditions.chimney;
  const ventHours = vents * LABOR_RATES.featureAdditions.vent;
  const valleyHours = valleyLength * LABOR_RATES.featureAdditions.valleyLinearFt;
  
  const featureHours = skylightHours + chimneyHours + ventHours + valleyHours;
  const totalHours = (baseHours + featureHours) * difficultyMultiplier;

  return {
    task: 'Flashing and Trim',
    roofSquares,
    features: { skylights, chimneys, vents, valleyLength },
    difficulty,
    baseHours: Math.round(baseHours * 100) / 100,
    featureHours: Math.round(featureHours * 100) / 100,
    totalHours: Math.round(totalHours * 100) / 100
  };
}

/**
 * Calculate total labor estimate for a complete roofing job
 * @param {object} params - Job parameters
 * @param {number} params.roofSquares - Roof size in squares
 * @param {boolean} params.tearOff - Whether tear-off is included
 * @param {number} params.existingLayers - Number of existing layers
 * @param {string} params.shingleType - Type of shingles
 * @param {string} params.difficulty - Difficulty level
 * @param {object} params.features - Additional features
 * @param {number} params.hourlyRate - Hourly labor rate in dollars
 * @param {number} params.crewSize - Number of workers
 * @returns {object} Complete labor estimate
 */
function calculateTotalLaborEstimate(params) {
  const {
    roofSquares,
    tearOff = true,
    existingLayers = 1,
    shingleType = 'architectural',
    difficulty = 'standard',
    features = {},
    hourlyRate = 50,
    crewSize = 3
  } = params;

  if (typeof roofSquares !== 'number' || roofSquares <= 0) {
    throw new Error('Roof squares must be a positive number');
  }
  if (typeof hourlyRate !== 'number' || hourlyRate <= 0) {
    throw new Error('Hourly rate must be a positive number');
  }
  if (typeof crewSize !== 'number' || crewSize < 1) {
    throw new Error('Crew size must be at least 1');
  }

  const tasks = [];
  let totalHours = 0;

  // Tear-off if needed
  if (tearOff) {
    const removal = calculateRemovalHours(roofSquares, existingLayers, difficulty);
    tasks.push(removal);
    totalHours += removal.totalHours;
  }

  // Underlayment
  const underlayment = calculateUnderlaymentHours(roofSquares, difficulty);
  tasks.push(underlayment);
  totalHours += underlayment.totalHours;

  // Shingle installation
  const installation = calculateInstallationHours(roofSquares, shingleType, difficulty);
  tasks.push(installation);
  totalHours += installation.totalHours;

  // Flashing and trim
  const flashing = calculateFlashingHours(roofSquares, features, difficulty);
  tasks.push(flashing);
  totalHours += flashing.totalHours;

  // Cleanup
  const cleanupHours = roofSquares * LABOR_RATES.productivity.cleanup;
  tasks.push({
    task: 'Cleanup',
    totalHours: Math.round(cleanupHours * 100) / 100
  });
  totalHours += cleanupHours;

  // Calculate costs and days
  const totalLaborCost = totalHours * hourlyRate;
  const workDays = Math.ceil(totalHours / (crewSize * 8)); // 8-hour workdays

  return {
    tasks,
    summary: {
      totalHours: Math.round(totalHours * 100) / 100,
      crewSize,
      hourlyRate: '$' + hourlyRate,
      totalLaborCost: Math.round(totalLaborCost * 100) / 100,
      estimatedDays: workDays
    }
  };
}

module.exports = {
  LABOR_RATES,
  calculateRemovalHours,
  calculateInstallationHours,
  calculateUnderlaymentHours,
  calculateFlashingHours,
  calculateTotalLaborEstimate
};
