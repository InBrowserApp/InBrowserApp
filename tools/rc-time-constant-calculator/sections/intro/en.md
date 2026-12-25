## How long does a capacitor take to charge?

Enter the resistance and capacitance, then select charging or discharging. Set the elapsed time to check the capacitor voltage at that instant. Enter a target voltage to find the delay before the circuit crosses that threshold. These two readings are independent.

The RC time constant is `τ = R × C`. Use ohms and farads to get seconds. With **10 kΩ and 100 µF**, the time constant is **1 s**. Doubling either component doubles the time to reach the same fraction of the voltage change.

- **Charging** from zero toward a constant supply follows `V(t) = Vs × (1 − exp(−t/τ))`. With a 5 V supply, the capacitor reaches about 3.161 V after 1 s and crosses 3.3 V after about 1.079 s.
- **Discharging** through the resistor follows `V(t) = V₀ × exp(−t/τ)`. Starting at 5 V, about 1.839 V remains after 1 s. In either direction, halfway takes about 0.693 s in this example.

## Why use five time constants?

After one time constant, about 63.2% of the voltage change is complete. After five, about 99.33% is complete. The ideal curve approaches its final voltage asymptotically, so choose a target strictly between zero and the full voltage.

For an RC delay, use the input switching threshold from the device datasheet. The model assumes a constant resistance and capacitance with no leakage or extra load. Component tolerances and loading can change the delay. For filter cutoff and phase, see the [RC and RLC Bode plot](../rc-rlc-bode-plot/).
