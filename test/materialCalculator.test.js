const { describe, it } = require('node:test');
const assert = require('node:assert');
const materialCalculator = require('../src/materialCalculator');

describe('materialCalculator', () => {
  describe('calculateShingleBundles', () => {
    it('should calculate correct bundles for architectural shingles', () => {
      const result = materialCalculator.calculateShingleBundles(2000, 'architecturalShingles', 0.10);
      assert.strictEqual(result.bundlesNeeded, 88); // (2000 * 1.1) / 25 = 88
      assert.strictEqual(result.roofSquares, 20);
    });

    it('should calculate correct bundles for 3-tab shingles', () => {
      const result = materialCalculator.calculateShingleBundles(1000, 'threeTabShingles', 0.10);
      assert.strictEqual(result.bundlesNeeded, 34); // (1000 * 1.1) / 33.33 = 33.003, ceil = 34
    });

    it('should throw error for invalid roof area', () => {
      assert.throws(() => {
        materialCalculator.calculateShingleBundles(0, 'architecturalShingles');
      }, /Roof area must be a positive number/);
    });

    it('should throw error for invalid shingle type', () => {
      assert.throws(() => {
        materialCalculator.calculateShingleBundles(1000, 'invalidType');
      }, /Invalid shingle type/);
    });

    it('should throw error for invalid waste factor', () => {
      assert.throws(() => {
        materialCalculator.calculateShingleBundles(1000, 'architecturalShingles', 1.5);
      }, /Waste factor must be a number between 0 and 1/);
    });
  });

  describe('calculateUnderlayment', () => {
    it('should calculate correct rolls for synthetic underlayment', () => {
      const result = materialCalculator.calculateUnderlayment(2000, 'syntheticUnderlayment', 0.10);
      assert.strictEqual(result.rollsNeeded, 3); // (2000 * 1.1) / 1000 = 2.2, ceil = 3
    });

    it('should calculate correct rolls for felt underlayment', () => {
      const result = materialCalculator.calculateUnderlayment(2000, 'felt30', 0.10);
      assert.strictEqual(result.rollsNeeded, 11); // (2000 * 1.1) / 200 = 11
    });

    it('should throw error for invalid roof area', () => {
      assert.throws(() => {
        materialCalculator.calculateUnderlayment(-100);
      }, /Roof area must be a positive number/);
    });
  });

  describe('calculateIceWaterShield', () => {
    it('should calculate correct rolls for eaves only', () => {
      const result = materialCalculator.calculateIceWaterShield(100, 0, 3);
      assert.strictEqual(result.rollsNeeded, 4); // (100 * 3) / 75 = 4
    });

    it('should calculate correct rolls with valleys', () => {
      const result = materialCalculator.calculateIceWaterShield(100, 50, 3);
      assert.strictEqual(result.rollsNeeded, 6); // (150 * 3) / 75 = 6
    });

    it('should throw error for negative eave length', () => {
      assert.throws(() => {
        materialCalculator.calculateIceWaterShield(-10);
      }, /Eave length must be a non-negative number/);
    });
  });

  describe('calculateDripEdge', () => {
    it('should calculate correct pieces', () => {
      const result = materialCalculator.calculateDripEdge(80, 40, 0.10);
      assert.strictEqual(result.piecesNeeded, 14); // (120 * 1.1) / 10 = 13.2, ceil = 14
    });

    it('should throw error for negative eave length', () => {
      assert.throws(() => {
        materialCalculator.calculateDripEdge(-10, 40);
      }, /Eave length must be a non-negative number/);
    });
  });

  describe('calculateStarterStrip', () => {
    it('should calculate correct bundles', () => {
      const result = materialCalculator.calculateStarterStrip(100, 50, 0.10);
      assert.strictEqual(result.bundlesNeeded, 2); // (150 * 1.1) / 100 = 1.65, ceil = 2
    });

    it('should handle eaves only', () => {
      const result = materialCalculator.calculateStarterStrip(200, 0, 0.05);
      assert.strictEqual(result.bundlesNeeded, 3); // (200 * 1.05) / 100 = 2.1, ceil = 3
    });
  });

  describe('calculateRidgeCap', () => {
    it('should calculate correct bundles', () => {
      const result = materialCalculator.calculateRidgeCap(60, 0.10);
      assert.strictEqual(result.bundlesNeeded, 3); // (60 * 1.1) / 25 = 2.64, ceil = 3
    });

    it('should throw error for negative ridge length', () => {
      assert.throws(() => {
        materialCalculator.calculateRidgeCap(-10);
      }, /Ridge length must be a non-negative number/);
    });
  });

  describe('calculateMaterialList', () => {
    it('should return complete material list', () => {
      const result = materialCalculator.calculateMaterialList({
        roofArea: 2000,
        eaveLength: 80,
        rakeLength: 40,
        ridgeLength: 40,
        valleyLength: 20
      });

      assert.ok(result.shingles);
      assert.ok(result.underlayment);
      assert.ok(result.iceWaterShield);
      assert.ok(result.dripEdge);
      assert.ok(result.starterStrip);
      assert.ok(result.ridgeCap);
    });

    it('should use custom shingle and underlayment types', () => {
      const result = materialCalculator.calculateMaterialList({
        roofArea: 1000,
        eaveLength: 60,
        rakeLength: 30,
        ridgeLength: 30,
        shingleType: 'threeTabShingles',
        underlaymentType: 'felt30'
      });

      assert.strictEqual(result.shingles.shingleType, '3-Tab Asphalt Shingles');
      assert.strictEqual(result.underlayment.underlaymentType, '30 lb Felt Underlayment');
    });
  });
});
