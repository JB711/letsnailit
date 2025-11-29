const { describe, it } = require('node:test');
const assert = require('node:assert');
const letsnailit = require('../src/index');

describe('letsnailit main module', () => {
  describe('module exports', () => {
    it('should export generateEstimate function', () => {
      assert.strictEqual(typeof letsnailit.generateEstimate, 'function');
    });

    it('should export roofArea calculator', () => {
      assert.ok(letsnailit.roofArea);
      assert.strictEqual(typeof letsnailit.roofArea.calculateRoofArea, 'function');
    });

    it('should export material calculator', () => {
      assert.ok(letsnailit.material);
      assert.strictEqual(typeof letsnailit.material.calculateShingleBundles, 'function');
    });

    it('should export waste calculator', () => {
      assert.ok(letsnailit.waste);
      assert.strictEqual(typeof letsnailit.waste.calculateWasteFactor, 'function');
    });

    it('should export labor calculator', () => {
      assert.ok(letsnailit.labor);
      assert.strictEqual(typeof letsnailit.labor.calculateTotalLaborEstimate, 'function');
    });
  });

  describe('generateEstimate', () => {
    it('should generate complete estimate', () => {
      const estimate = letsnailit.generateEstimate({
        length: 50,
        width: 30,
        pitch: '6:12',
        eaveLength: 100,
        rakeLength: 60,
        ridgeLength: 50,
        valleyLength: 20,
        complexity: {
          valleys: 'few',
          hips: 'few',
          dormers: 'none',
          pitch: 'medium'
        },
        laborFeatures: {
          skylights: 1,
          chimneys: 1,
          vents: 4
        },
        tearOff: true,
        existingLayers: 1,
        difficulty: 'standard',
        hourlyRate: 50,
        crewSize: 3
      });

      // Check roof measurements
      assert.ok(estimate.roofMeasurements);
      assert.strictEqual(estimate.roofMeasurements.length, 50);
      assert.strictEqual(estimate.roofMeasurements.width, 30);
      assert.ok(estimate.roofMeasurements.roofSquares > 0);

      // Check waste analysis
      assert.ok(estimate.wasteAnalysis);
      assert.ok(estimate.wasteAnalysis.wasteFactor > 0);

      // Check materials
      assert.ok(estimate.materials);
      assert.ok(estimate.materials.shingles);
      assert.ok(estimate.materials.underlayment);
      assert.ok(estimate.materials.iceWaterShield);
      assert.ok(estimate.materials.dripEdge);
      assert.ok(estimate.materials.starterStrip);
      assert.ok(estimate.materials.ridgeCap);

      // Check labor
      assert.ok(estimate.labor);
      assert.ok(estimate.labor.tasks);
      assert.ok(estimate.labor.summary);
      assert.ok(estimate.labor.summary.totalLaborCost > 0);

      // Check timestamp
      assert.ok(estimate.generatedAt);
    });

    it('should use default values when not provided', () => {
      const estimate = letsnailit.generateEstimate({
        length: 40,
        width: 25,
        pitch: '4:12',
        eaveLength: 80,
        rakeLength: 50,
        ridgeLength: 40
      });

      assert.ok(estimate.roofMeasurements);
      assert.ok(estimate.materials);
      assert.ok(estimate.labor);
    });

    it('should handle different shingle types', () => {
      const threeTab = letsnailit.generateEstimate({
        length: 40,
        width: 25,
        pitch: '4:12',
        eaveLength: 80,
        rakeLength: 50,
        ridgeLength: 40,
        shingleType: 'threeTabShingles'
      });

      assert.strictEqual(threeTab.materials.shingles.shingleType, '3-Tab Asphalt Shingles');
    });

    it('should calculate correctly for complex roof', () => {
      const estimate = letsnailit.generateEstimate({
        length: 60,
        width: 40,
        pitch: '9:12',
        eaveLength: 120,
        rakeLength: 80,
        ridgeLength: 60,
        valleyLength: 40,
        complexity: {
          valleys: 'several',
          hips: 'several',
          dormers: 'few',
          pitch: 'steep'
        },
        difficulty: 'difficult',
        hourlyRate: 60,
        crewSize: 4
      });

      assert.strictEqual(estimate.wasteAnalysis.complexityLevel, 'complex');
      assert.ok(estimate.labor.summary.totalHours > 0);
    });
  });
});
