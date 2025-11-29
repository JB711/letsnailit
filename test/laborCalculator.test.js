const { describe, it } = require('node:test');
const assert = require('node:assert');
const laborCalculator = require('../src/laborCalculator');

describe('laborCalculator', () => {
  describe('calculateRemovalHours', () => {
    it('should calculate correct hours for single layer removal', () => {
      const result = laborCalculator.calculateRemovalHours(20, 1, 'standard');
      assert.strictEqual(result.task, 'Shingle Removal');
      assert.strictEqual(result.baseHours, 10); // 20 * 0.5
      assert.strictEqual(result.totalHours, 10); // 10 * 1 * 1
    });

    it('should increase time for multiple layers', () => {
      const singleLayer = laborCalculator.calculateRemovalHours(20, 1, 'standard');
      const doubleLayers = laborCalculator.calculateRemovalHours(20, 2, 'standard');
      assert.ok(doubleLayers.totalHours > singleLayer.totalHours);
    });

    it('should apply difficulty modifier', () => {
      const standard = laborCalculator.calculateRemovalHours(20, 1, 'standard');
      const difficult = laborCalculator.calculateRemovalHours(20, 1, 'difficult');
      assert.strictEqual(difficult.totalHours, standard.totalHours * 1.5);
    });

    it('should throw error for invalid roof squares', () => {
      assert.throws(() => {
        laborCalculator.calculateRemovalHours(0, 1, 'standard');
      }, /Roof squares must be a positive number/);
    });

    it('should throw error for invalid layers', () => {
      assert.throws(() => {
        laborCalculator.calculateRemovalHours(20, 0, 'standard');
      }, /Layers must be at least 1/);
    });
  });

  describe('calculateInstallationHours', () => {
    it('should calculate correct hours for standard installation', () => {
      const result = laborCalculator.calculateInstallationHours(20, 'threeTab', 'standard');
      assert.strictEqual(result.task, 'Shingle Installation');
      assert.strictEqual(result.baseHours, 20); // 20 * 1.0
      assert.strictEqual(result.totalHours, 20);
    });

    it('should add time for architectural shingles', () => {
      const threeTab = laborCalculator.calculateInstallationHours(20, 'threeTab', 'standard');
      const architectural = laborCalculator.calculateInstallationHours(20, 'architectural', 'standard');
      assert.ok(architectural.totalHours > threeTab.totalHours);
    });

    it('should throw error for invalid difficulty', () => {
      assert.throws(() => {
        laborCalculator.calculateInstallationHours(20, 'architectural', 'invalid');
      }, /Invalid difficulty level/);
    });
  });

  describe('calculateUnderlaymentHours', () => {
    it('should calculate correct hours', () => {
      const result = laborCalculator.calculateUnderlaymentHours(20, 'standard');
      assert.strictEqual(result.task, 'Underlayment Installation');
      assert.strictEqual(result.baseHours, 5); // 20 * 0.25
      assert.strictEqual(result.totalHours, 5);
    });

    it('should apply difficulty modifier', () => {
      const standard = laborCalculator.calculateUnderlaymentHours(20, 'standard');
      const moderate = laborCalculator.calculateUnderlaymentHours(20, 'moderate');
      assert.strictEqual(moderate.totalHours, standard.totalHours * 1.25);
    });
  });

  describe('calculateFlashingHours', () => {
    it('should calculate base hours without features', () => {
      const result = laborCalculator.calculateFlashingHours(20, {}, 'standard');
      assert.strictEqual(result.task, 'Flashing and Trim');
      assert.strictEqual(result.baseHours, 3); // 20 * 0.15
    });

    it('should add hours for skylights', () => {
      const noFeatures = laborCalculator.calculateFlashingHours(20, {}, 'standard');
      const withSkylights = laborCalculator.calculateFlashingHours(20, { skylights: 2 }, 'standard');
      assert.strictEqual(withSkylights.totalHours, noFeatures.totalHours + 4); // 2 * 2 hours
    });

    it('should add hours for chimneys', () => {
      const noFeatures = laborCalculator.calculateFlashingHours(20, {}, 'standard');
      const withChimney = laborCalculator.calculateFlashingHours(20, { chimneys: 1 }, 'standard');
      assert.strictEqual(withChimney.totalHours, noFeatures.totalHours + 3); // 1 * 3 hours
    });

    it('should add hours for valleys', () => {
      const result = laborCalculator.calculateFlashingHours(20, { valleyLength: 30 }, 'standard');
      assert.strictEqual(result.featureHours, 3); // 30 * 0.1
    });
  });

  describe('calculateTotalLaborEstimate', () => {
    it('should calculate complete labor estimate', () => {
      const result = laborCalculator.calculateTotalLaborEstimate({
        roofSquares: 20,
        tearOff: true,
        existingLayers: 1,
        shingleType: 'architectural',
        difficulty: 'standard',
        hourlyRate: 50,
        crewSize: 3
      });

      assert.ok(result.tasks);
      assert.ok(result.tasks.length >= 4);
      assert.ok(result.summary);
      assert.ok(result.summary.totalHours > 0);
      assert.ok(result.summary.totalLaborCost > 0);
      assert.ok(result.summary.estimatedDays >= 1);
    });

    it('should skip tear-off when not needed', () => {
      const withTearOff = laborCalculator.calculateTotalLaborEstimate({
        roofSquares: 20,
        tearOff: true,
        hourlyRate: 50,
        crewSize: 3
      });

      const withoutTearOff = laborCalculator.calculateTotalLaborEstimate({
        roofSquares: 20,
        tearOff: false,
        hourlyRate: 50,
        crewSize: 3
      });

      assert.ok(withoutTearOff.summary.totalHours < withTearOff.summary.totalHours);
    });

    it('should calculate labor cost correctly', () => {
      const result = laborCalculator.calculateTotalLaborEstimate({
        roofSquares: 10,
        tearOff: false,
        hourlyRate: 100,
        crewSize: 2
      });

      assert.strictEqual(
        result.summary.totalLaborCost,
        Math.round(result.summary.totalHours * 100 * 100) / 100
      );
    });

    it('should throw error for invalid roof squares', () => {
      assert.throws(() => {
        laborCalculator.calculateTotalLaborEstimate({
          roofSquares: 0,
          hourlyRate: 50,
          crewSize: 3
        });
      }, /Roof squares must be a positive number/);
    });

    it('should throw error for invalid hourly rate', () => {
      assert.throws(() => {
        laborCalculator.calculateTotalLaborEstimate({
          roofSquares: 20,
          hourlyRate: 0,
          crewSize: 3
        });
      }, /Hourly rate must be a positive number/);
    });

    it('should throw error for invalid crew size', () => {
      assert.throws(() => {
        laborCalculator.calculateTotalLaborEstimate({
          roofSquares: 20,
          hourlyRate: 50,
          crewSize: 0
        });
      }, /Crew size must be at least 1/);
    });
  });
});
