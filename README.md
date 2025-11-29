# LetsNailIt

A comprehensive suite of roofing tools for contractors. Calculate roof areas, material needs, waste factors, and labor estimates with ease.

## Features

- **Roof Area Calculator** - Calculate actual roof area based on dimensions and pitch
- **Material Calculator** - Estimate shingles, underlayment, ice & water shield, drip edge, starter strips, and ridge caps
- **Waste Factor Calculator** - Determine appropriate waste percentages based on roof complexity
- **Labor Calculator** - Estimate labor hours and costs for complete roofing jobs

## Installation

```bash
npm install letsnailit
```

## Usage

### Generate a Complete Estimate

```javascript
const letsnailit = require('letsnailit');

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

console.log(estimate);
```

### Calculate Roof Area

```javascript
const { roofArea } = require('letsnailit');

// Calculate area for a single roof section
const area = roofArea.calculateRoofArea(50, 30, '6:12');
console.log(`Roof area: ${area} sq ft`);

// Convert to roofing squares (100 sq ft)
const squares = roofArea.areaToSquares(area);
console.log(`Roof squares: ${squares}`);

// Calculate for multiple sections
const totalArea = roofArea.calculateTotalRoofArea([
  { length: 30, width: 20, pitch: '4:12' },
  { length: 25, width: 15, pitch: '6:12' }
]);
```

### Calculate Materials

```javascript
const { material } = require('letsnailit');

// Calculate shingle bundles
const shingles = material.calculateShingleBundles(2000, 'architecturalShingles', 0.10);
console.log(`Bundles needed: ${shingles.bundlesNeeded}`);

// Calculate complete material list
const materials = material.calculateMaterialList({
  roofArea: 2000,
  eaveLength: 100,
  rakeLength: 60,
  ridgeLength: 50,
  valleyLength: 20,
  shingleType: 'architecturalShingles',
  underlaymentType: 'syntheticUnderlayment',
  wasteFactor: 0.10
});
```

### Calculate Waste Factor

```javascript
const { waste } = require('letsnailit');

// Auto-calculate waste factor based on roof complexity
const wasteAnalysis = waste.calculateWasteFactor({
  valleys: 'few',
  hips: 'several',
  dormers: 'none',
  pitch: 'steep',
  skylights: 'few'
});
console.log(`Recommended waste factor: ${wasteAnalysis.wastePercentage}`);

// Or use a preset level
const factor = waste.getWasteFactorByLevel('moderate');
```

### Calculate Labor

```javascript
const { labor } = require('letsnailit');

// Calculate complete labor estimate
const laborEstimate = labor.calculateTotalLaborEstimate({
  roofSquares: 20,
  tearOff: true,
  existingLayers: 1,
  shingleType: 'architectural',
  difficulty: 'standard',
  features: {
    skylights: 2,
    chimneys: 1,
    vents: 6,
    valleyLength: 40
  },
  hourlyRate: 50,
  crewSize: 3
});

console.log(`Total hours: ${laborEstimate.summary.totalHours}`);
console.log(`Estimated days: ${laborEstimate.summary.estimatedDays}`);
console.log(`Total labor cost: $${laborEstimate.summary.totalLaborCost}`);
```

## API Reference

### Roof Area Calculator

| Function | Description |
|----------|-------------|
| `calculateRoofArea(length, width, pitch)` | Calculate roof area in square feet |
| `calculateTotalRoofArea(sections)` | Calculate total area for multiple roof sections |
| `areaToSquares(sqft)` | Convert square feet to roofing squares |
| `getPitchMultiplier(pitch)` | Get the multiplier for a given pitch |
| `calculatePitchMultiplier(rise, run)` | Calculate multiplier from rise/run values |

### Material Calculator

| Function | Description |
|----------|-------------|
| `calculateShingleBundles(area, type, waste)` | Calculate shingle bundles needed |
| `calculateUnderlayment(area, type, waste)` | Calculate underlayment rolls needed |
| `calculateIceWaterShield(eaves, valleys, width)` | Calculate ice & water shield rolls |
| `calculateDripEdge(eaves, rakes, waste)` | Calculate drip edge pieces needed |
| `calculateStarterStrip(eaves, rakes, waste)` | Calculate starter strip bundles |
| `calculateRidgeCap(ridgeLength, waste)` | Calculate ridge cap bundles needed |
| `calculateMaterialList(params)` | Generate complete material list |

### Waste Calculator

| Function | Description |
|----------|-------------|
| `calculateWasteFactor(features)` | Calculate waste factor based on roof complexity |
| `getWasteFactorByLevel(level)` | Get waste factor for preset complexity level |
| `calculateWasteAmount(base, factor)` | Calculate waste amount for a given quantity |

### Labor Calculator

| Function | Description |
|----------|-------------|
| `calculateRemovalHours(squares, layers, difficulty)` | Calculate tear-off labor hours |
| `calculateInstallationHours(squares, type, difficulty)` | Calculate installation hours |
| `calculateUnderlaymentHours(squares, difficulty)` | Calculate underlayment labor hours |
| `calculateFlashingHours(squares, features, difficulty)` | Calculate flashing/trim hours |
| `calculateTotalLaborEstimate(params)` | Generate complete labor estimate |

## Supported Values

### Roof Pitches
Standard pitches from `1:12` to `12:12` are supported, or provide custom rise:run values.

### Shingle Types
- `threeTabShingles` - 3-Tab Asphalt Shingles
- `architecturalShingles` - Architectural/Dimensional Shingles

### Underlayment Types
- `felt15` - 15 lb Felt Underlayment
- `felt30` - 30 lb Felt Underlayment
- `syntheticUnderlayment` - Synthetic Underlayment

### Difficulty Levels
- `easy` - Ground level, low pitch
- `standard` - Normal conditions
- `moderate` - Second story, moderate pitch
- `difficult` - Third story, steep pitch
- `veryDifficult` - Extreme conditions

### Complexity Levels
- `simple` - 5% waste
- `moderate` - 10% waste
- `complex` - 15% waste
- `veryComplex` - 20% waste

## Testing

```bash
npm test
```

## Linting

```bash
npm run lint
```

## License

ISC