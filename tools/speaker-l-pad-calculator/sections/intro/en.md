## How to calculate an L-pad for a tweeter

If a tweeter is 3 dB more sensitive than a woofer under the same test conditions, start with 3 dB of attenuation. Enter the driver impedance and the desired reduction as a positive number. The calculator finds two resistors that keep the input impedance equal to the driver impedance in a resistive model.

Connect the L-pad after the high-pass section of the [speaker crossover](../speaker-crossover-calculator/). The two circles on the left are the input terminals. Put R1 in series with the driver and R2 directly across the driver terminals. The diagram labels the driver Z. The L-pad does not replace the high-pass filter.

## Example with an 8 Ω driver

For 6 dB of attenuation, use approximately 3.99 Ω in series and 8.04 Ω in parallel. With 10 W entering the network, R1 dissipates about 4.99 W, R2 about 2.50 W and the driver receives about 2.51 W.

To check parts you have on hand, switch to the resistor check and enter the actual values. With R1 at 4 Ω and R2 at 8 Ω, the same driver gets half the input voltage. The attenuation is about 6.02 dB and the input impedance is 8 Ω.

## Formulas and power ratings

For attenuation A in decibels and driver impedance Z, the voltage ratio is `k = 10^(−A/20)`. The ideal resistors are `R1 = Z(1 − k)` and `R2 = Zk/(1 − k)`. For other values, the parallel combination of R2 and Z forms the lower leg of a [voltage divider](../voltage-divider-calculator/). Add R1 to that combination to find the input impedance.

Real driver impedance varies with frequency. Check the load seen by the crossover and amplifier, measure the response and allow for component tolerances. Use power resistors with adequate cooling and a rating above the calculated dissipation, following the manufacturer’s derating guidance.
