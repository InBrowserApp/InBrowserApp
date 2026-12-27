## How to measure an SVG path

Copy the text inside the `d` attribute of a single `<path>` element. Paste it without the surrounding quotes. The browser estimates the total length in local SVG user units with `getTotalLength()`. The preview scales to fit without changing the measurements. The bounding box gives the geometric extents before stroke width, markers and transforms.

Try `M0 0 H3 V4 Z`. The first two sides measure 3 and 4 units. The closing command `Z` adds a diagonal of 5 units, bringing the perimeter to 12. Remove `Z` and the length drops to 7.

## Find a point along a curve

Move the slider to place a marker at a percentage of the total distance. At 50% on the closed triangle, the marker is 6 units from the start at `(3, 3)`. On a Bézier curve, half the distance may differ from the point at parameter 0.5. The browser uses `getPointAtLength()`. A new move command starts a separate subpath. The gap adds no length, so the marker can jump.

## Using the length for a stroke animation

For a single continuous path, set `stroke-dasharray` and `stroke-dashoffset` to the copied length, then animate the offset to zero with [CSS keyframes](/tools/css-animation-generator/). Use unitless values. If the element sets `pathLength`, use that declared scale for the dash values. Each subpath restarts the dash pattern.

The same path can look larger or smaller depending on the viewBox, CSS size and transforms. A user unit need not equal a screen pixel. Check the complete artwork in the [SVG viewer](/tools/svg-viewer/). Curves and arcs can give slightly different estimates across browsers.
