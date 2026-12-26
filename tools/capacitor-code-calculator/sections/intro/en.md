## How to read a three-digit capacitor code

On many ceramic and film capacitors, the first two digits are the significant digits. The third gives a multiplier in picofarads (pF). For a final digit from 0 through 7, multiply by ten raised to that digit. For example, **104** means 10 × 10⁴ pF = 100,000 pF = **100 nF** = 0.1 µF. A final zero means multiply by one, so **100** is 10 pF.

Two multiplier digits represent fractions in this convention. **8** means × 0.01 and **9** means × 0.1. That makes **478** equal to 0.47 pF and **479** equal to 4.7 pF. Check the manufacturer's data sheet for other marking systems.

## What does the letter in 473J mean?

The three digits give 47 × 1,000 pF, or **47 nF**. The letter J indicates ±5% tolerance. Five percent of 47 nF is 2.35 nF, so the specified range is **44.65 to 49.35 nF**. K means ±10%, M means ±20% and Z means −20% to +80%.

A bare code gives the nominal value only. The code does not establish the voltage rating, polarity or dielectric. Check those separately before choosing a replacement.

## Find a code from a capacitance

Include the unit with the number. Enter **0.1 µF** or **100 nF** to get **104**. You can type uF for µF. One microfarad is 1,000 nF or 1,000,000 pF. A value such as 123 nF has no exact code in this two-significant-digit format. The calculator will not round it to a different part.

Use the [RC Time Constant Calculator](../rc-time-constant-calculator/) to explore how the capacitance affects charging time. For a chip resistor, use the [SMD Resistor Code Calculator](../smd-resistor-code-calculator/), which reads markings in ohms.
