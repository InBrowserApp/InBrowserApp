## How do I calculate power factor from kW and kVA?

Divide active power (P) in kilowatts by apparent power (S) in kilovolt-amperes. **PF = P ÷ S**. Use totals for the same load at the same time. For a balanced three-phase load, use the total for all three phases in both fields. If the meter already shows power factor, choose that input instead and enter 0.8 for 80%.

A motor drawing **80 kW** at **100 kVA** has a power factor of **0.8**. For sinusoidal voltage and current, the power triangle gives reactive power **Q = √(S² − P²)**, or 60 kvar in this example. The calculation assumes an inductive load. The ratio alone cannot tell you whether current leads or lags voltage.

## How much reactive compensation do I need?

At constant active power, divide kW by the target power factor to find the new kVA. Calculate the new reactive power with the same triangle and subtract it from the original reactive power. For the motor above, a target of **0.95** gives **84.211 kVA** and about **26.295 kvar** remaining. The difference is **33.705 kvar** of capacitive compensation. If the target is already met, the calculator leaves the load unchanged.

## Does correction reduce energy use?

A higher power factor reduces current at the same voltage and active power. The load still requires 80 kW in this example. Savings depend on losses and the utility tariff. With distorted waveforms, true power factor can differ from the displacement factor cos φ. Use measured harmonic and load data for equipment selection. This estimate cannot size a capacitor bank for a real installation by itself.
