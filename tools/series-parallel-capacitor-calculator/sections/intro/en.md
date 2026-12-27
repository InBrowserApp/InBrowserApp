## How to calculate equivalent capacitance

Enter the value printed on each capacitor and choose its unit. Add a row for each additional component. Both results update together, so you can compare the two ways of connecting the same parts. If a ceramic capacitor is marked `104`, the [capacitor code calculator](../capacitor-code-calculator/) decodes it as 100 nF.

For example, 100 nF and 0.1 µF are equal because 1 µF is 1000 nF. Connect these two capacitors in series to get **50 nF**, or in parallel to get **200 nF**. This is useful when choosing parts for an [RC timing circuit](../rc-time-constant-calculator/).

## Which formula applies?

Use the same unit for all values when calculating by hand.

- **In series**, the capacitors form a single path with no branches between them. Add the reciprocals and invert the sum. For two capacitors, `C = C1 × C2 / (C1 + C2)`. The result is smaller than the smallest capacitor.
- **In parallel**, every capacitor connects across the same two nodes. The capacitances add directly, so `C = C1 + C2 + …`. The result exceeds the largest capacitor.

For a mixed circuit, replace a group that is entirely in series or parallel with its equivalent capacitance. Then repeat for the remaining groups.

## Can I add the voltage ratings?

This calculator uses ideal capacitances. It does not determine a safe operating voltage. In parallel, every component sees the full applied voltage. In series, voltage can divide unevenly because of different capacitances and leakage currents. Check the component data sheets before building a circuit.
