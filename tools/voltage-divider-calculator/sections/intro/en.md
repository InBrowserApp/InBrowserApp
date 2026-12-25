## How to calculate a voltage divider

Choose the unknown value. Enter the input voltage and either both resistors or the target output voltage and one resistor. R1 connects the supply to the output node. R2 connects that node to ground. Choose Ω, kΩ or MΩ beside each resistance to match your component values.

With no load, the same current flows through both resistors. The output is the voltage across R2.

`Vout = Vin × R2 / (R1 + R2)`

For example, a 5 V input with R1 and R2 both at 10 kΩ gives **2.5 V**. To get 2 V from 5 V with R1 at 15 kΩ, select R2. The required lower resistance is **10 kΩ**.

## Why the output drops under load

A resistive load RL from the output to ground sits in parallel with R2. Replace R2 in the formula with `R2 × RL / (R2 + RL)`. For the two 10 kΩ resistors above, adding a 10 kΩ load reduces the lower branch to 5 kΩ. The output falls to about **1.667 V** and the supply delivers about 0.333 mA.

When solving for R2, the required lower branch resistance is `R1 × Vout / (Vin − Vout)`. It must be smaller than RL. Otherwise no finite positive R2 can reach the target.

## Choosing practical resistor values

This model assumes an ideal DC source and fixed resistances. Use a divider for signals or references. A device that draws varying current can change the voltage substantially. Check resistor tolerances and input limits before connecting hardware.

Use [Ohm’s law](/tools/ohms-law-calculator/) to check power dissipation or explore the individual voltage drops in the [DC Circuit Lab](/tools/dc-circuit-lab/).
