## How to read a chip resistor

Enter the characters printed on the resistor, including any leading zeros. A code like **103** means 10 × 10³ Ω, or **10 kΩ**. The last digit tells you how many zeros to append. The same rule applies to four digits, so **1002** means 100 × 10² Ω, also 10 kΩ. A final zero means multiply by one. For example, **100** is 10 Ω.

## What does R mean?

In **4R7**, the R takes the place of a decimal point. The value is 4.7 Ω. **R22** means 0.22 Ω, or 220 mΩ. A marking made entirely of zeros, such as **000**, usually indicates a zero-ohm link used to connect two points on the board.

## How EIA-96 codes work

The first two digits are an index from 01 to 96 in the E96 series. The letter gives the multiplier. In **68X**, index 68 stands for 499 and X means × 0.1, giving **49.9 Ω**. In **01C**, 01 stands for 100 and C means × 100, giving **10 kΩ**.

Some manufacturers use R instead of Y for × 0.01. That makes **10R** ambiguous. It can mean 10 Ω with a decimal point or 124 × 0.01 = 1.24 Ω under EIA-96. Check the part documentation. The marking alone does not establish the power rating or tolerance.

For a resistor with colored bands, use the [resistor color code calculator](/tools/resistor-color-code-calculator/). To calculate current from voltage and resistance, use [Ohm’s law](/tools/ohms-law-calculator/).
