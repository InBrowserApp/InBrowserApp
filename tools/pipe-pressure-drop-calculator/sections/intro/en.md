## How much pressure does a pipe lose?

Enter a known volume flow rate, the actual inside diameter and the straight length. Use absolute roughness in units of length. A nominal pipe size can differ from the bore, and corrosion or deposits can make an old pipe rougher. For a hydraulically smooth wall, enter zero roughness.

For example, 60 L/min of water at 20 °C through 10 m of pipe with a 25 mm bore and 0.0015 mm roughness gives a mean velocity of about 2.04 m/s. The pressure drop is **17.43 kPa**, equivalent to **1.78 m** of water. Doubling the length doubles the loss at the same flow.

## Darcy–Weisbach equation

Divide the flow rate by the cross-sectional area to get velocity v. The pressure drop in pascals is `Δp = f × (L/D) × ρv²/2`, with length L and diameter D in meters, density ρ in kg/m³ and velocity in m/s. Divide by ρ and by 9.80665 m/s² to get head loss in meters of the flowing liquid.

The [Reynolds number](/tools/reynolds-number-calculator/) is `Re = ρvD/μ`. Convert dynamic viscosity μ from mPa·s to Pa·s by dividing by 1,000. The water example uses 998.2 kg/m³ and 1.002 mPa·s. For other liquids or temperatures, change both properties.

- Below 2,300 the Darcy friction factor is `64/Re`.
- From 2,300 through 4,000 disturbances can change the flow regime, so the calculator withholds the loss estimate.
- Above 4,000 the calculator solves the Colebrook equation using Re and the ratio of roughness to diameter. The Darcy factor is four times the Fanning factor.

## Does this include bends or changes in height?

The estimate covers steady, fully developed flow of a Newtonian liquid in a full circular pipe of constant diameter. The calculator limits relative roughness to 5%. Add valve and fitting losses separately. Account for elevation with the [hydrostatic pressure calculator](/tools/hydrostatic-pressure-calculator/). If you know velocity instead of flow, use the [pipe flow rate calculator](/tools/pipe-flow-rate-calculator/).
