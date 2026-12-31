## How to calculate a passive two-way speaker crossover

Enter the crossover frequency in hertz and the impedance of each driver in ohms. If you have impedance curves, use the magnitude near the crossover point as an approximation. Nominal impedance is a rough starting point. The DC resistance measured with a multimeter can be quite different.

Both branches connect to the same amplifier output. The two circles on the left of each diagram are the input terminals. The rectangle on the right represents the driver as a resistance. The woofer gets a series inductor (L) to reduce high frequencies. The tweeter gets a series capacitor (C) to reduce low frequencies. Second-order filters add a component in parallel with each driver.

## Which filter should you choose?

A first-order filter rolls off at 6 dB per octave. Both second-order options roll off at 12 dB per octave. These are the slopes far into the stopband. At the crossover frequency each first-order or second-order Butterworth branch is about 3 dB down. Each second-order Linkwitz–Riley branch is about 6 dB down.

For example, at 2,500 Hz with an 8 Ω woofer and a 6 Ω tweeter, a second-order Butterworth filter uses **0.7203 mH in series and 5.627 µF in parallel** for the woofer. The tweeter uses **7.503 µF in series and 0.5402 mH in parallel**.

## Formulas and practical limits

With angular frequency `ω = 2πf` and branch resistance `R`, first order uses `L = R/ω` for the woofer and `C = 1/(ωR)` for the tweeter. For second order use `L = R/(ωQ)` and `C = Q/(ωR)` in each branch. Use `Q = 1/√2` for Butterworth and `Q = 0.5` for Linkwitz–Riley. These formulas give henries and farads.

The two ideal second-order outputs are 180° apart at crossover. Reversing one driver is common for second-order Linkwitz–Riley with aligned drivers. Actual polarity depends on driver response and placement. Check the tweeter’s recommended minimum crossover and slope, component ratings and amplifier load. Measure the finished speaker because impedance, sensitivity and coil resistance affect the result.

Use the [reactance calculator](../reactance-calculator/) to check a component at a given frequency and the [speaker SPL calculator](../speaker-spl-calculator/) to estimate listening levels.
