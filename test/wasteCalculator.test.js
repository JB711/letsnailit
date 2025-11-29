const { describe, it } = require('node:test');
const assert = require('node:assert');
const wasteCalculator = require('../src/wasteCalculator');

describe('wasteCalculator', () => {
  describe('calculateWasteFactor', () => {
    it('should return simple waste factor for basic roof', () => {
      const result = wasteCalculator.calculateWasteFactor({
        valleys: 'none',
        hips: 'none',
        dormers: 'none',
        pitch: 'low',
        skylights: 'none'
      });
      assert.strictEqual(result.complexityLevel, 'simple');
      assert.strictEqual(result.wasteFactor, 0.05);
    });

    it('should return moderate waste factor for standard roof', () => {
      const result = wasteCalculator.calculateWasteFactor({
        valleys: 'few',
        hips: 'few',
        dormers: 'none',
        pitch: 'medium',
        skylights: 'none'
      });
      assert.strictEqual(result.complexityLevel, 'moderate');
      assert.strictEqual(result.wasteFactor, 0.10);
    });

    it('should return complex waste factor for difficult roof', () => {
      const result = wasteCalculator.calculateWasteFactor({
        valleys: 'several',
        hips: 'several',
        dormers: 'few',
        pitch: 'steep',
        skylights: 'few'
      });
      assert.strictEqual(result.complexityLevel, 'complex');
      assert.strictEqual(result.wasteFactor, 0.15);
    });

    it('should return very complex waste factor for extreme roof', () => {
      const result = wasteCalculator.calculateWasteFactor({
        valleys: 'many',
        hips: 'many',
        dormers: 'several',
        pitch: 'verySteep',
        skylights: 'several'
      });
      assert.strictEqual(result.complexityLevel, 'veryComplex');
      assert.strictEqual(result.wasteFactor, 0.20);
    });

    it('should use defaults when called with empty object', () => {
      const result = wasteCalculator.calculateWasteFactor({});
      assert.ok(result.wasteFactor >= 0.05);
      assert.ok(result.complexityLevel);
    });

    it('should include breakdown in result', () => {
      const result = wasteCalculator.calculateWasteFactor({
        valleys: 'few',
        pitch: 'medium'
      });
      assert.ok(result.breakdown);
      assert.ok(typeof result.totalScore === 'number');
    });
  });

  describe('getWasteFactorByLevel', () => {
    it('should return correct factor for simple level', () => {
      assert.strictEqual(wasteCalculator.getWasteFactorByLevel('simple'), 0.05);
    });

    it('should return correct factor for moderate level', () => {
      assert.strictEqual(wasteCalculator.getWasteFactorByLevel('moderate'), 0.10);
    });

    it('should return correct factor for complex level', () => {
      assert.strictEqual(wasteCalculator.getWasteFactorByLevel('complex'), 0.15);
    });

    it('should return correct factor for very complex level', () => {
      assert.strictEqual(wasteCalculator.getWasteFactorByLevel('veryComplex'), 0.20);
    });

    it('should throw error for invalid level', () => {
      assert.throws(() => {
        wasteCalculator.getWasteFactorByLevel('invalid');
      }, /Invalid complexity level/);
    });
  });

  describe('calculateWasteAmount', () => {
    it('should calculate correct waste amount', () => {
      const result = wasteCalculator.calculateWasteAmount(100, 0.10);
      assert.strictEqual(result.wasteAmount, 10);
      assert.strictEqual(result.totalAmount, 110);
    });

    it('should handle zero waste factor', () => {
      const result = wasteCalculator.calculateWasteAmount(100, 0);
      assert.strictEqual(result.wasteAmount, 0);
      assert.strictEqual(result.totalAmount, 100);
    });

    it('should throw error for negative base amount', () => {
      assert.throws(() => {
        wasteCalculator.calculateWasteAmount(-100, 0.10);
      }, /Base amount must be a non-negative number/);
    });

    it('should throw error for invalid waste factor', () => {
      assert.throws(() => {
        wasteCalculator.calculateWasteAmount(100, 1.5);
      }, /Waste factor must be a number between 0 and 1/);
    });
  });
});
