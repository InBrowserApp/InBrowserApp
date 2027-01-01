## How to measure an air core coil

Use a cylindrical coil with one layer of evenly spaced wire and no magnetic core. Measure the mean diameter **D** through the centers of the wires on opposite sides. For a tight fit on a 24.4 mm former, wire with a 1 mm insulated diameter gives a mean diameter of **25.4 mm**. The winding length **ℓ** is the axial span of the winding, excluding the leads. It is not the length of wire on the spool.

Choose the length unit for both dimensions. To estimate an existing coil, select inductance and count the complete turns. To design a coil, select turns and enter the target in nH, µH or mH.

## Wheeler’s single-layer formula

With mean radius `r = D / 2` and winding length `ℓ` in inches, the approximate inductance in microhenries is `L = r² × N² / (9r + 10ℓ)`. The calculator converts metric dimensions using 25.4 mm per inch.

For a coil 1 inch in diameter and 1 inch long with 20 turns, `L = 0.5² × 20² / (9 × 0.5 + 10 × 1)`, or about **6.90 µH**. Doubling the turns at the same diameter and length quadruples the estimate.

## How many turns for 10 µH?

With the same dimensions, solving for N gives about **24.08 turns**. At a fixed winding length, 24 turns give about 9.93 µH and 25 turns give about 10.78 µH. Adjust the spacing to keep the winding length fixed. If the wire will not fit, change the dimensions and recalculate. The [wire gauge converter](/tools/awg-wire-size-converter/) gives bare wire diameters. Allow extra room for insulation.

## When to measure the actual inductance

This approximation works best with winding length greater than 0.4 times the diameter. Very few turns, wide spacing, nearby metal and stray capacitance can change the result. Ferrite cores, multilayer windings and flat spirals require different models. For tuning, check the finished inductor with a meter and use the measured value in the [LC resonant frequency calculator](/tools/lc-resonant-frequency-calculator/).
