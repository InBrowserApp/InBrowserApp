## Measuring a two-pulley belt drive

To replace a belt, measure the distance between the shaft centers and look up each pulley's pitch diameter. Enter the diameters in either order. For an adjustable motor mount, select **Center distance** and enter the pitch length of a stock belt to find the required spacing.

Check the manufacturer's dimensions. The pitch line runs inside the belt, so measuring around its outer surface gives a different length. For a timing belt, multiply the number of belt teeth by the tooth pitch. A 260-tooth belt with a 5 mm pitch has a pitch length of 1,300 mm. For a V-belt, check whether the catalog lists inside, outside or pitch length.

## How the belt length is calculated

An open belt follows two straight tangents and two circular arcs. Each wrap angle shows how much of a pulley the belt touches. The smaller pulley has less than 180° of contact when the diameters differ.

With radii R and r (R ≥ r) and center distance C, let `α = asin((R − r) / C)` in radians. Each straight span is `C × cos(α)`. Adding both spans and the contact arcs gives the pitch length.

`L = 2C × cos(α) + R × (π + 2α) + r × (π − 2α)`

For 100 mm and 200 mm pulleys spaced 400 mm apart, each straight span measures about 396.86 mm. The belt length is about **1,277.50 mm**. With two equal diameters D, the formula simplifies to `L = 2C + πD`.

## Before ordering a belt

Check physical clearance, minimum wrap and the adjustment range needed to install and tension the belt. The diagram assumes a taut belt without stretch, crossing or extra pulleys. Use the [unit converter](../unit-converter/) if your drawings and catalog use different units.
