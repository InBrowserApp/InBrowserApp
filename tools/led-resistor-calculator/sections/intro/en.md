## How to choose a resistor for an LED

Enter the DC supply voltage, the forward voltage of one LED at the intended current, that current in milliamps and the number of identical LEDs in series. Use the datasheet for your LED. Forward voltage varies with the part, current and temperature, even among LEDs of the same color.

For a **5 V** supply, one **2 V** LED and a target of **12 mA**, the resistor drops 3 V. The calculated resistance is 250 Ω. The first E24 value at or above that resistance is **270 Ω**. At the stated voltages, this gives about 11.11 mA and the resistor dissipates 33.33 mW.

## Series resistor formula and E24 values

Subtract the combined LED voltage from the supply voltage. Divide the remaining voltage by the target current in amperes using [Ohm’s law](/tools/ohms-law-calculator/). With current in milliamps, the formula for ohms is `R = 1000 × (Vs − N × Vf) / I`. If the supply cannot cover all the LED drops with voltage left for the resistor, reduce the number of LEDs in series.

E24 is a series of 24 preferred resistance values per decade. Rounding up keeps the estimated current at or below the target under nominal conditions. Use the [resistor color code calculator](/tools/resistor-color-code-calculator/) to check the bands on a component.

## What power rating do I need?

Resistor power in watts is `P = V² / R`, where V is the voltage across the resistor. Check maximum supply voltage, minimum LED forward voltage and minimum resistance including tolerance. Allow for heat and the manufacturer's derating curve. Do not treat the LED's absolute maximum current as a target.

Use a separate resistor for each parallel string. This calculator covers low-voltage DC indicator circuits. High-power LEDs generally need a constant-current driver.
