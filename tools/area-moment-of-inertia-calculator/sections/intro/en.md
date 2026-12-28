## Which way should a rectangular beam stand?

A solid rectangle 50 mm wide and 100 mm tall has an area of 5,000 mm². Its second moment of area about the horizontal axis is about 4,166,667 mm⁴. Turn it on its side and the area stays the same, but the horizontal-axis value falls to about 1,041,667 mm⁴. With the same material, the upright beam has four times the bending stiffness about that axis.

Choose a cross section and enter its **outside dimensions** in one unit. For a tube, enter the thickness of one wall. For an I-beam, use the full flange width and overall height, including both flanges. The drawing shows the horizontal x-axis and vertical y-axis through the centroid.

## How to calculate Ix and Iy

The second moment of area weights each small piece of area by the square of its distance from the axis. Material far from the axis contributes more. This explains why I-beams have wide flanges. The result has units of length to the fourth power. A mass moment of inertia describes resistance to angular acceleration and requires mass information.

- For width b and height h, a rectangle has `Ix = b h³ / 12` and `Iy = h b³ / 12`.
- For diameter D, a solid circle has `Ix = Iy = π D⁴ / 64`.
- For a tube, subtract the centered opening from the outer shape. Subtract twice the wall thickness from each outside dimension to find the opening.
- For a symmetric I-section, subtract the two side openings from the enclosing rectangle, accounting for their distances from the y-axis.

## What does section modulus tell you?

Divide the second moment of area by the distance to the outermost fiber. For these symmetric sections, `Sx = 2 Ix / h` and `Sy = 2 Iy / b`. Use the diameter for both dimensions of a circle. In simple elastic bending about one principal axis, the maximum bending stress magnitude is `|M| / S`. A moment in N·mm divided by a modulus in mm³ gives N/mm², equivalent to MPa.

Use the [beam reaction calculator](../beam-reaction-calculator/) to find support forces before working out bending moments. For real rolled sections, check the manufacturer's tables for corner radii and fillets. Geometry alone cannot establish a safe load.
