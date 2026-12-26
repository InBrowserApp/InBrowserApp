## From a bent bracket to a flat blank

Use this calculator for one bend with a constant inside radius. Enter the sheet thickness and the finished inside radius in the same unit. The bend angle is how far the sheet turns from flat. If a drawing gives the inside angle, subtract it from 180°.

For the flat length, extend the two outside faces to their imaginary intersection. Measure A and B from that corner to each end. If you already know the two straight lengths up to the tangent points, add the bend allowance directly to those lengths.

## Bend allowance and bend deduction

The neutral axis is the layer that keeps its length during bending. The K-factor is its distance from the inside surface divided by sheet thickness. With thickness T, inside radius R and bend angle θ in radians, the arc length along this layer is the **bend allowance**.

- Bend allowance `BA = θ × (R + K × T)`
- Outside setback on each leg `S = (R + T) × tan(θ / 2)`
- Bend deduction `BD = 2 × S − BA`
- Flat length `L = A + B − BD`

For a 90° bend in 2 mm sheet with a 3 mm inside radius and K = 0.4, the allowance is 5.969 mm and each setback is 5 mm. Subtract the 4.031 mm deduction once from the sum of the 50 mm and 30 mm outside legs. The blank is 75.969 mm long.

## Choosing a K-factor

The starting value of 0.4 is an example. Material, tooling and forming method affect the result. Use a shop bend table or check a test piece before cutting a batch. A leg shorter than the setback cannot reach the tangent point. Actual tooling may require a longer flange.

This model excludes hems and multiple bends. Once you know the blank length, estimate the [metal weight](../metal-weight-calculator/) or plan repeated cuts with the [linear cut list optimizer](../linear-cut-list-optimizer/).
