## Tune an LC circuit

Choose the quantity to calculate and enter the two known values. For example, a 10 µH inductor and a 100 pF capacitor resonate at about **5.033 MHz**. To tune that coil to **5 MHz**, select capacitance and enter 5 MHz and 10 µH. The ideal value is about **101.32 pF**. Use the [capacitor combination calculator](../series-parallel-capacitor-calculator/) to try values you have on hand.

## How does LC resonance work?

Energy moves between the magnetic field of the inductor and the electric field of the capacitor. At resonance, the two [reactance magnitudes](../reactance-calculator/) are equal. An ideal series LC circuit has zero impedance at resonance, while an ideal parallel LC tank has infinite impedance.

- Resonant frequency in hertz — `f = 1 / (2π√(LC))`
- Inductance in henries — `L = 1 / ((2πf)²C)`
- Capacitance in farads — `C = 1 / ((2πf)²L)`

Doubling either component alone divides the frequency by √2. Doubling both halves it.

## How far can component tolerances shift the frequency?

Choose the symmetric tolerance of each part, or set it to 0% to hold that value fixed. For 10 µH ±5% and 100 pF ±10%, the lowest frequency is about **4.683 MHz** with both values at their maximum. The highest is about **5.443 MHz** with both at their minimum.

These are worst-case limits for the ideal model. When you solve for a component, the range uses its unrounded calculated value. Stray capacitance, coil losses and loading can change the measured response. To explore resistance and bandwidth, use the [RLC Bode plot](../rc-rlc-bode-plot/).
