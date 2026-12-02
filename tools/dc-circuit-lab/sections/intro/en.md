## Calculate current, voltage drop, and power in a DC circuit

Choose **Series**, **Parallel**, or **Series–parallel**, then set the source voltage and the values of `R1`, `R2`, and `R3`. Select `Ω`, `kΩ`, or `MΩ` for each resistor. The schematic and measurements update as you edit. Your values stay in place when you switch connections, so you can see what changes when the same parts are wired differently.

The results give the equivalent resistance seen by the source, the total current, and the total power dissipated by the resistors. The table shows each resistor’s voltage drop, current, and power. The circuit uses an ideal DC voltage source and resistors with fixed values.

## Try a series–parallel circuit

The opening example places `R1 = 100 Ω` in series with `R2 = 200 Ω` and `R3 = 300 Ω` in parallel. The parallel pair has an equivalent resistance of `120 Ω`, giving a total of `220 Ω`. With a `9 V` source, total current is about `40.91 mA`. About `4.09 V` drops across `R1`, leaving `4.91 V` across both parallel branches. Switch to **Series** with the same components to see the total resistance rise to `600 Ω` and the current fall to `15 mA`.

## How do the connections change the result?

- In **series**, resistances add and the same current flows through every resistor. A larger resistance has a larger voltage drop.
- In **parallel**, the resistors share the same voltage. The branch currents add to the total current. Equivalent resistance is the reciprocal of the sum of the reciprocal resistances.
- In **series–parallel**, find the equivalent resistance of the parallel pair first, then add the series resistor.

Use Ohm’s law, `V = I × R`, to check the voltage and current in each part. Power is `P = V × I`. A negative source voltage reverses the signs of current and voltage drop relative to the symbols in the schematic, while the resistors still dissipate positive power.
