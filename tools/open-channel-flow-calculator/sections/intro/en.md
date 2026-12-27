## How much water can a channel carry?

Choose **Find flow** to estimate discharge at a known water depth. Choose **Find depth** to estimate the normal depth for a target discharge. Measure depth vertically from the bed to the water surface. Switching units converts the dimensions and flow.

- For a rectangular drain, enter the inside width and set the side slope to 0.
- For a trapezoidal ditch with sides that extend 2 m horizontally for every 1 m of rise, enter 2. Use the flat bottom width, excluding the banks.
- For a symmetric V-shaped channel, set the bottom width to 0 and enter a positive side slope.

Enter the longitudinal bed slope as a percentage. A fall of 1 m in 1,000 m is 0.1%. Use the [slope calculator](../slope-calculator/) if you know the fall and horizontal distance. Choose Manning’s n for the actual lining and its condition. Weeds and debris increase resistance, so a higher n gives less flow at the same depth.

## Example for a rectangular drain

With a bottom width of 2 m, depth of 1 m and vertical walls, the flow area is 2 m². The bottom and both wet walls give a wetted perimeter of 4 m. The free surface is excluded. The hydraulic radius is therefore 0.5 m. At a bed slope of 0.1% and n of 0.015, mean velocity is about 1.328 m/s and discharge is 2.656 m³/s.

## Manning’s equation and normal depth

For bottom width b, water depth y and side slope z, the area is `A = y(b + zy)` and the wetted perimeter is `P = b + 2y√(1 + z²)`. The hydraulic radius is `R = A/P`. With slope S expressed as a decimal, the metric equations are `V = R^(2/3) × √S / n` and `Q = AV`. Measurements in feet are converted to metres for calculation. The calculator finds normal depth by adjusting y until the calculated discharge matches the target.

This estimate assumes the energy slope equals the bed slope. Backwater, bends and changes in section can alter the water level. Allow for freeboard separately when comparing depth with bank height. For a full pipe with known velocity, use the [pipe flow rate calculator](../pipe-flow-rate-calculator/).
