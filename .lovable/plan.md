
## Smooth Route Path Implementation

### Problem
The current route path uses straight line segments (`L x y`) connecting consecutive cities, which creates noticeable hard angles and doesn't feel organic.

### Solution
Replace the linear path generation with **cubic Bézier curves** that smoothly flow through all 20 cities. This will create an organic, natural-looking route that feels like water flowing from north to south.

### Technical Approach

#### 1. Catmull-Rom to Cubic Bézier Conversion
Instead of `L` (Line) commands, use `C` (Cubic Bézier) commands. For smooth curves that pass through all points:
- For each city point, calculate control points based on neighboring cities
- Use a standard algorithm: control point 1 for segment i is derived from cities i-1, i, and i+1
- Control point 2 for segment i is derived from cities i, i+1, and i+2
- This creates smooth curves that naturally pass through all waypoints

#### 2. Implementation Changes in `InteractiveMapSection.tsx` (lines 51-55)

**Current logic:**
```javascript
const routePath = cities.map((c, i) => {
  const svgX = 60 + c.x * 4.2;
  const svgY = 30 + c.y * 5.8;
  return `${i === 0 ? 'M' : 'L'} ${svgX} ${svgY}`;
}).join(' ');
```

**New logic:**
- Convert cities array to SVG coordinates first
- Apply Catmull-Rom spline algorithm to generate smooth control points
- Build path using `M` (move) for first point, then `C` (cubic Bézier) commands for each segment
- Use a tension parameter (0.5 is standard) to control the "smoothness" of curves

#### 3. Code Structure
```javascript
// 1. Create points array with SVG coordinates
const points = cities.map(c => ({
  x: 60 + c.x * 4.2,
  y: 30 + c.y * 5.8
}));

// 2. Calculate control points using Catmull-Rom algorithm
// For each segment, compute 2 control points from 4 neighboring vertices
// Apply tension factor for curve smoothness

// 3. Build path string using M + C commands
// M {startX} {startY} C {cp1x} {cp1y} {cp2x} {cp2y} {endX} {endY} ...
```

#### 4. Benefits
- Smooth, organic flow that feels natural (like a river flowing south)
- No hard angles at city intersections
- Maintains all 20 city positions exactly as defined
- Works with existing gradient, shadow, and highlight layers
- No changes needed to city markers, labels, or popup logic

#### 5. Fine-tuning Options
- **Tension parameter**: Adjust how "tight" or "loose" the curves feel
- Can be tweaked if curves feel too sharp or too loose after implementation

### Files to Modify
- `src/components/sections/InteractiveMapSection.tsx` (lines 51-55 and the route path rendering)

### Visual Impact
- Route will flow smoothly from Würzburg (north) through the Tauber valley, around Rothenburg, down through Dinkelsbühl and Nördlingen, along the Danube, and finally sweep toward the Alps at Füssen
- The gradient on the path will remain, creating a beautiful color transition from gold to green
