

## Elevation Map Style + Contextual City Popups

Two major upgrades to the interactive map in `InteractiveMapSection.tsx`:

---

### 1. Popup appears next to the clicked city

Instead of the info card always sitting at the bottom-right corner, it will be **dynamically positioned beside the city marker** that was clicked.

- Add a `useRef` on the map container to calculate relative positions
- Convert each city's SVG coordinates (x, y) into percentage-based CSS `top` and `left` values
- **Smart side-flipping**: cities on the left half of the map show the popup to their right, and vice versa
- **Vertical clamping**: cities near the top or bottom shift the popup to avoid overflowing the container
- **Mobile fallback**: on small screens, the popup will remain centered at the bottom (not enough horizontal space for side positioning)

---

### 2. Topographic elevation map style

Replace the flat cream background with **layered SVG terrain** inspired by the reference images -- organic contour lines, subtle terrain fills, and a dramatic alpine finish at the bottom. All done with SVG paths and gradients (no external images).

**Terrain elements (from background to foreground):**

- **Elevation background gradient**: Cream/light sage (north, flat Franconia) transitioning to deeper greens and tan-brown (south, approaching Alps)
- **Contour lines**: 8-10 organic closed Bezier curves that increase in density toward the south, using muted greens `hsl(95 20% 88%)` and tans `hsl(35 25% 78%)`
- **River paths**: Thin flowing curves in muted blue `hsl(200 30% 75%)` for the Main, Tauber, Danube, and Lech rivers
- **Tree clusters**: Small triangular tree shapes scattered in forested areas (dark green fills)
- **Vineyard hints**: Tiny parallel lines near Wurzburg for the wine region

**Alpine mountains at the bottom (replacing the single zigzag):**

- 3-4 layered overlapping mountain ridge paths with increasing height
- Each ridge uses a different shade (light green, sage, tan, brown)
- White gradient snow caps on the tallest peaks
- Creates a simple isometric/paper-craft feel matching the reference images

**Color palette (within site theme):**
- Contour lines: `hsl(40 20% 85%)` to `hsl(35 25% 75%)`
- Lowlands: `hsl(95 20% 90%)` light sage
- Hills: `hsl(90 25% 80%)` medium green  
- Mountains: `hsl(35 30% 65%)` tan/brown
- Snow: white at low opacity
- Rivers: `hsl(200 30% 75%)` muted blue

---

### 3. What stays the same

- All 20 city positions and data
- The smooth Bezier route path (just implemented)
- Route gradient, shadow, and highlight layers
- City markers with pulse animations
- Legend at the bottom
- Highway label hints

---

### Technical details

**Single file modified:** `src/components/sections/InteractiveMapSection.tsx`

Changes:
1. Add `useRef` import and ref on the map container div
2. Compute popup position from selected city's coordinates as percentages, with side-flip logic
3. Replace flat `rect` background with layered SVG terrain group (new gradients in `defs`, contour paths, river paths, tree polygons)
4. Replace the single Alps zigzag line with a multi-layered mountain range SVG group with snow-cap gradients
5. Remove the flat grid lines (replaced by organic contour lines)
6. Update popup's className from fixed `bottom-4 right-4` to dynamic `style={{ top, left }}` positioning

