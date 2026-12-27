## Enter a list of point masses

Paste columns from a spreadsheet without the header. Start each row with a positive mass. Use `m x` for a line, `m x y` for a plane or `m x y z` for space. The number of columns determines the dimension. Negative coordinates are valid. Leave out unit symbols and thousands separators.

Measure all positions from the same origin. For example, if masses are in kilograms and positions in centimetres, the total is in kilograms and the center coordinates are in centimetres. To include an extended part, use its own center of mass as its position.

## Center of mass formula and example

Each coordinate is a [weighted average](../weighted-average-calculator/) with mass as the weight. For the x coordinate, `x = Σ(mᵢ × xᵢ) / Σmᵢ`. Repeat the calculation for y and z when present.

Place 2 kg at (0, 0), 1 kg at (6, 0) and 3 kg at (0, 4). The total mass is 6 kg. The x coordinate is `(2 × 0 + 1 × 6 + 3 × 0) / 6 = 1`. The y coordinate is `(2 × 0 + 1 × 0 + 3 × 4) / 6 = 2`. The center is **(1, 2)**, even though no mass sits there.

## Is the center of gravity the same?

In a uniform gravitational field, the center of gravity coincides with the center of mass. For two equal masses it lies at the [midpoint](../distance-and-midpoint-calculator/). For unequal masses it lies closer to the heavier one.

To find a balance point along a beam, enter each load and its signed position along the beam. Include the beam itself if its mass matters. The [torque calculator](../torque-calculator/) can help you check the turning effect of a force about a pivot.
