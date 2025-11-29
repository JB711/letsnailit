/**
 * LetsNailIt - A Suite of Roofing Tools for Contractors
 * 
 * This module provides comprehensive tools for roofing contractors including:
 * - Roof area calculations
 * - Material estimations
 * - Waste factor calculations
 * - Labor hour and cost estimates
 */

const roofAreaCalculator = require('./roofAreaCalculator');
const materialCalculator = require('./materialCalculator');
const wasteCalculator = require('./wasteCalculator');
const laborCalculator = require('./laborCalculator');

/**
 * Generate a complete roofing estimate
 * @param {object} params - Project parameters
 * @param {number} params.length - Roof length in feet
 * @param {number} params.width - Roof width in feet
 * @param {string} params.pitch - Roof pitch (e.g., "6:12")
 * @param {number} params.eaveLength - Total eave length in feet
 * @param {number} params.rakeLength - Total rake length in feet
 * @param {number} params.ridgeLength - Total ridge/hip length in feet
 * @param {number} params.valleyLength - Total valley length in feet
 * @param {object} params.complexity - Roof complexity features
 * @param {object} params.laborFeatures - Features for labor calculation
 * @param {string} params.shingleType - Type of shingles
 * @param {string} params.underlaymentType - Type of underlayment
 * @param {boolean} params.tearOff - Whether tear-off is included
 * @param {number} params.existingLayers - Number of existing layers
 * @param {string} params.difficulty - Job difficulty level
 * @param {number} params.hourlyRate - Hourly labor rate
 * @param {number} params.crewSize - Number of workers
 * @returns {object} Complete project estimate
 */
function generateEstimate(params) {
  const {
    length,
    width,
    pitch,
    eaveLength,
    rakeLength,
    ridgeLength,
    valleyLength = 0,
    complexity,
    laborFeatures = {},
    shingleType = 'architecturalShingles',
    underlaymentType = 'syntheticUnderlayment',
    tearOff = true,
    existingLayers = 1,
    difficulty = 'standard',
    hourlyRate = 50,
    crewSize = 3
  } = params;

  // Calculate roof area
  const roofArea = roofAreaCalculator.calculateRoofArea(length, width, pitch);
  const roofSquares = roofAreaCalculator.areaToSquares(roofArea);

  // Calculate waste factor
  const wasteAnalysis = wasteCalculator.calculateWasteFactor(complexity);

  // Calculate materials
  const materials = materialCalculator.calculateMaterialList({
    roofArea,
    eaveLength,
    rakeLength,
    ridgeLength,
    valleyLength,
    shingleType,
    underlaymentType,
    wasteFactor: wasteAnalysis.wasteFactor
  });

  // Calculate labor
  const labor = laborCalculator.calculateTotalLaborEstimate({
    roofSquares,
    tearOff,
    existingLayers,
    shingleType: shingleType === 'architecturalShingles' ? 'architectural' : 'threeTab',
    difficulty,
    features: laborFeatures,
    hourlyRate,
    crewSize
  });

  return {
    roofMeasurements: {
      length,
      width,
      pitch,
      roofArea: roofArea + ' sq ft',
      roofSquares
    },
    wasteAnalysis,
    materials,
    labor,
    generatedAt: new Date().toISOString()
  };
}

module.exports = {
  // Main estimate generator
  generateEstimate,
  
  // Individual calculators
  roofArea: roofAreaCalculator,
  material: materialCalculator,
  waste: wasteCalculator,
  labor: laborCalculator
};
