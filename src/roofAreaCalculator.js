/**
 * Roof Area Calculator
 * Calculates the actual roof area based on base dimensions and roof pitch
 */

/**
 * Common roof pitch multipliers (run:rise ratio)
 * Example: 4:12 pitch means 4 inches rise for every 12 inches run
 */
const PITCH_MULTIPLIERS = {
  '1:12': 1.003,
  '2:12': 1.014,
  '3:12': 1.031,
  '4:12': 1.054,
  '5:12': 1.083,
  '6:12': 1.118,
  '7:12': 1.158,
  '8:12': 1.202,
  '9:12': 1.250,
  '10:12': 1.302,
  '11:12': 1.357,
  '12:12': 1.414
};

/**
 * Calculate the pitch multiplier from rise and run values
 * @param {number} rise - Vertical rise in inches
 * @param {number} run - Horizontal run in inches (typically 12)
 * @returns {number} The pitch multiplier
 */
function calculatePitchMultiplier(rise, run = 12) {
  if (typeof rise !== 'number' || rise < 0) {
    throw new Error('Rise must be a non-negative number');
  }
  if (typeof run !== 'number' || run <= 0) {
    throw new Error('Run must be a positive number');
  }
  return Math.sqrt(1 + Math.pow(rise / run, 2));
}

/**
 * Get pitch multiplier from standard pitch notation (e.g., "4:12")
 * @param {string} pitch - Pitch in standard notation (e.g., "4:12")
 * @returns {number} The pitch multiplier
 */
function getPitchMultiplier(pitch) {
  if (typeof pitch !== 'string') {
    throw new Error('Pitch must be a string in format "rise:run" (e.g., "4:12")');
  }
  
  const normalized = pitch.trim();
  if (PITCH_MULTIPLIERS[normalized]) {
    return PITCH_MULTIPLIERS[normalized];
  }
  
  const parts = normalized.split(':');
  if (parts.length !== 2) {
    throw new Error('Invalid pitch format. Use "rise:run" (e.g., "4:12")');
  }
  
  const rise = parseFloat(parts[0]);
  const run = parseFloat(parts[1]);
  
  if (isNaN(rise) || isNaN(run)) {
    throw new Error('Invalid pitch values. Rise and run must be numbers');
  }
  
  return calculatePitchMultiplier(rise, run);
}

/**
 * Calculate roof area in square feet
 * @param {number} length - Roof length in feet
 * @param {number} width - Roof width in feet
 * @param {string|number} pitch - Pitch as string (e.g., "4:12") or multiplier
 * @returns {number} Roof area in square feet
 */
function calculateRoofArea(length, width, pitch) {
  if (typeof length !== 'number' || length <= 0) {
    throw new Error('Length must be a positive number');
  }
  if (typeof width !== 'number' || width <= 0) {
    throw new Error('Width must be a positive number');
  }
  
  const baseArea = length * width;
  let multiplier;
  
  if (typeof pitch === 'number') {
    if (pitch < 1) {
      throw new Error('Pitch multiplier must be at least 1');
    }
    multiplier = pitch;
  } else {
    multiplier = getPitchMultiplier(pitch);
  }
  
  return Math.round(baseArea * multiplier * 100) / 100;
}

/**
 * Calculate total roof area for multiple sections
 * @param {Array<{length: number, width: number, pitch: string|number}>} sections - Array of roof sections
 * @returns {number} Total roof area in square feet
 */
function calculateTotalRoofArea(sections) {
  if (!Array.isArray(sections) || sections.length === 0) {
    throw new Error('Sections must be a non-empty array');
  }
  
  let total = 0;
  for (const section of sections) {
    total += calculateRoofArea(section.length, section.width, section.pitch);
  }
  
  return Math.round(total * 100) / 100;
}

/**
 * Convert roof area to roofing squares (1 square = 100 sq ft)
 * @param {number} squareFeet - Area in square feet
 * @returns {number} Number of roofing squares
 */
function areaToSquares(squareFeet) {
  if (typeof squareFeet !== 'number' || squareFeet < 0) {
    throw new Error('Square feet must be a non-negative number');
  }
  // Convert to squares and round to 2 decimal places
  const squares = squareFeet / 100;
  return Math.round(squares * 100) / 100;
}

module.exports = {
  PITCH_MULTIPLIERS,
  calculatePitchMultiplier,
  getPitchMultiplier,
  calculateRoofArea,
  calculateTotalRoofArea,
  areaToSquares
};
