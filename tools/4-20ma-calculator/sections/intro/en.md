## How do I convert 4–20 mA to a process value?

Enter the readings configured at 4 mA and 20 mA on a linear transmitter. Select the quantity you know and enter its reading. The other two values update immediately. The optional unit labels the reading and the five calibration points. Changing the label does not convert units.

For a temperature transmitter set to −50 °C at 4 mA and 150 °C at 20 mA, a measured 12 mA is halfway through the span. The temperature is 50 °C. Here 4 mA represents the start of the range, even though the temperature there is below zero.

## How do I find the expected current?

The current span is 16 mA. With `A` and `B` as the values at 4 and 20 mA, the fraction of span is `f = (I − 4) / 16` for current in mA. The process value is `A + f × (B − A)`. To work backwards from a reading `x`, use `f = (x − A) / (B − A)` and `I = 4 + 16 × f`.

In the temperature example, 100 °C is 75% of span, so expect 16 mA. Descending ranges also work. For 10 bar at 4 mA and 0 bar at 20 mA, 8 mA gives 7.5 bar.

## Checking a transmitter or PLC input

Copy the table to compare expected readings at 4, 8, 12, 16 and 20 mA with the display or PLC. If you measure voltage across a known resistor, use [Ohm’s law](/tools/ohms-law-calculator/) first. For example, 3 V across 250 Ω gives 12 mA.

Values outside the configured span are extrapolated. A device may clamp its output or signal a fault. Check its documentation before interpreting such readings. This calculation assumes a linear signal. For a differential pressure signal that still needs square root extraction, the percentage of pressure span is not the percentage of flow. For other linear signal ranges, use [linear interpolation](/tools/linear-interpolation-calculator/).
