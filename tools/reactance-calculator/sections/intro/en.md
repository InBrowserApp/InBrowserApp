## How to calculate capacitive and inductive reactance

Choose **Capacitor** or **Inductor**, select the quantity you need and enter the two known values. For a sinusoidal signal, reactance describes how a component opposes alternating current by storing and returning energy. Its magnitude is measured in ohms (Ω).

- **Capacitor** — `X_C = 1 / (2πfC)`. A 100 nF capacitor at 1 kHz has about 1,591.55 Ω of reactance. At 10 kHz it has only 159.15 Ω. Use the [capacitor code calculator](../capacitor-code-calculator/) to read a marking such as 104.
- **Inductor** — `X_L = 2πfL`. A 10 mH inductor at 1 kHz has about 62.83 Ω of reactance. At 10 kHz that rises to 628.32 Ω.

The formulas use frequency `f` in hertz, capacitance `C` in farads and inductance `L` in henries. Check the unit next to each value. A microfarad (µF) is 1,000 nanofarads (nF).

## Find a component value or frequency

For example, to get 100 Ω of capacitive reactance at 1 kHz, choose **Capacitance** and enter those two values. The required capacitance is about 1.592 µF. An inductor with the same reactance magnitude at that frequency would need about 15.92 mH.

To find the frequency instead, use `f = 1 / (2πCX_C)` for a capacitor or `f = X_L / (2πL)` for an inductor.

## Why does capacitor impedance have a minus sign?

The calculator uses positive magnitudes. In the usual phasor convention, a capacitor has impedance `Z = −jX_C` and an inductor has `Z = +jX_L`. The imaginary unit `j` describes the quarter-cycle phase shift. In a series circuit these opposite reactances can cancel. Explore resonance with the [RC and RLC Bode plot calculator](../rc-rlc-bode-plot/).

At steady DC an ideal capacitor acts as an open circuit and an ideal inductor as a short circuit. Use a positive frequency here. Real parts have resistance and parasitic effects, especially near self-resonance. Check the manufacturer's impedance curve when selecting a physical part.
