## How to make 250 Ω with standard resistors

Suppose a circuit calls for 250 Ω and you have an E24 resistor kit. Enter `250`, select Ω and choose E24. The closest single resistor is **240 Ω**, which is 4% below the target. Two standard parts can give you 250 Ω in either arrangement.

- **Series** — Connect 120 Ω and 130 Ω end to end. Their resistances add up to 250 Ω.
- **Parallel** — Connect 300 Ω and 1.5 kΩ across the same two points. Multiply the resistances and divide by their sum. In ohms, `300 × 1500 ÷ (300 + 1500) = 250`.

The calculator finds the smallest absolute difference for each arrangement. You can use two identical parts. If several pairs tie, it favors the pair with the smaller gap between their values. To check currents and voltage drops, try the [DC Circuit Lab](/tools/dc-circuit-lab/).

## Which resistor series should I choose?

Choose the series that matches your parts. E6, E12, E24 and E96 have 6, 12, 24 and 96 preferred values per factor of ten. For example, E12 includes 4.7 Ω, 47 Ω and 470 Ω. The search uses standard nominal values from 1 Ω through 10 MΩ. To identify a component, read its [color bands](/tools/resistor-color-code-calculator/) or [SMD marking](/tools/smd-resistor-code-calculator/).

## What does the percentage error mean?

Subtract the target from the equivalent resistance, divide by the target and multiply by 100. A negative error means the result is too low. A positive error means it is too high.

A 0% match is exact for the marked values. Real resistance varies with manufacturing tolerance and temperature. Check the required tolerance and the power dissipated in each resistor before choosing parts.
