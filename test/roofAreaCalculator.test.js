const { describe, it } = require('node:test');
const assert = require('node:assert');
const roofAreaCalculator = require('../src/roofAreaCalculator');

describe('roofAreaCalculator', () => {
  describe('calculatePitchMultiplier', () => {
    it('should calculate correct multiplier for 4:12 pitch', () => {
      const multiplier = roofAreaCalculator.calculatePitchMultiplier(4, 12);
      assert.ok(Math.abs(multiplier - 1.054) < 0.001);
    });

    it('should calculate correct multiplier for 12:12 pitch', () => {
      const multiplier = roofAreaCalculator.calculatePitchMultiplier(12, 12);
      assert.ok(Math.abs(multiplier - 1.414) < 0.001);
    });

    it('should throw error for negative rise', () => {
      assert.throws(() => {
        roofAreaCalculator.calculatePitchMultiplier(-1, 12);
      }, /Rise must be a non-negative number/);
    });

    it('should throw error for zero run', () => {
      assert.throws(() => {
        roofAreaCalculator.calculatePitchMultiplier(4, 0);
      }, /Run must be a positive number/);
    });
  });

  describe('getPitchMultiplier', () => {
    it('should return correct multiplier for standard pitch notation', () => {
      const multiplier = roofAreaCalculator.getPitchMultiplier('6:12');
      assert.strictEqual(multiplier, 1.118);
    });

    it('should calculate custom pitch values', () => {
      const multiplier = roofAreaCalculator.getPitchMultiplier('5:10');
      assert.ok(multiplier > 1);
    });

    it('should throw error for invalid format', () => {
      assert.throws(() => {
        roofAreaCalculator.getPitchMultiplier('invalid');
      }, /Invalid pitch format/);
    });
  });

  describe('calculateRoofArea', () => {
    it('should calculate correct area for simple roof', () => {
      const area = roofAreaCalculator.calculateRoofArea(50, 30, '4:12');
      assert.strictEqual(area, 1581); // 50 * 30 * 1.054
    });

    it('should accept numeric multiplier', () => {
      const area = roofAreaCalculator.calculateRoofArea(50, 30, 1.054);
      assert.strictEqual(area, 1581);
    });

    it('should throw error for invalid length', () => {
      assert.throws(() => {
        roofAreaCalculator.calculateRoofArea(0, 30, '4:12');
      }, /Length must be a positive number/);
    });

    it('should throw error for invalid width', () => {
      assert.throws(() => {
        roofAreaCalculator.calculateRoofArea(50, -5, '4:12');
      }, /Width must be a positive number/);
    });
  });

  describe('calculateTotalRoofArea', () => {
    it('should sum areas from multiple sections', () => {
      const sections = [
        { length: 30, width: 20, pitch: '4:12' },
        { length: 25, width: 15, pitch: '6:12' }
      ];
      const total = roofAreaCalculator.calculateTotalRoofArea(sections);
      assert.ok(total > 1000);
    });

    it('should throw error for empty array', () => {
      assert.throws(() => {
        roofAreaCalculator.calculateTotalRoofArea([]);
      }, /Sections must be a non-empty array/);
    });
  });

  describe('areaToSquares', () => {
    it('should convert square feet to roofing squares', () => {
      const squares = roofAreaCalculator.areaToSquares(1500);
      assert.strictEqual(squares, 15);
    });

    it('should handle decimal results', () => {
      const squares = roofAreaCalculator.areaToSquares(1575);
      assert.strictEqual(squares, 15.75);
    });

    it('should throw error for negative value', () => {
      assert.throws(() => {
        roofAreaCalculator.areaToSquares(-100);
      }, /Square feet must be a non-negative number/);
    });
  });
});
