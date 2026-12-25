## How much voltage reaches a 12 V light?

Enter the supply voltage under load, the current the device draws and the **one-way distance** from the source to the device. Select the wire material and enter the metal cross-section in mm² or select an American Wire Gauge (AWG) size. Exclude the insulation.

For a 12 V lamp drawing 5 A through 10 m of 2.5 mm² copper cable, the current travels 20 m in total. The loop resistance is 0.13792 Ω. The cable drops 0.6896 V (about 5.75%), leaving about 11.31 V at the lamp. Both conductors together dissipate 3.448 W.

## Calculate DC cable resistance and power loss

For two identical wires, loop resistance is `R = 2 × ρ × L / A`. Here L is the one-way length in meters and A is the cross-sectional area of one conductor in mm². The calculator uses approximate resistivities at 20 °C of 0.01724 Ω·mm²/m for copper and 0.02826 Ω·mm²/m for aluminum. One foot equals 0.3048 m. A smaller AWG number means a larger conductor.

By [Ohm’s law](/tools/ohms-law-calculator/), the drop is `ΔV = I × R`. Divide it by the supply voltage and multiply by 100 for the percentage. Subtract the drop from the supply voltage to find the load voltage. Cable loss is `P = I² × R`, so doubling the current quadruples the loss for the same cable resistance.

## What can change the actual voltage?

The estimate assumes a fixed DC current and a single load at the far end. Hot wires, connectors and splices can add resistance. A regulated device may draw more current as voltage falls. Check the device’s minimum input voltage and measure at its terminals under load.

Use the [Watts to Amps Calculator](/tools/watts-to-amps-calculator/) to estimate current from DC input power or the [Battery Runtime Calculator](/tools/battery-runtime-calculator/) to estimate operating time. Check current ratings, protection and local wiring rules separately before choosing a cable.
