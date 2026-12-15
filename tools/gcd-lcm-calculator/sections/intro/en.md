## How to find the GCD and LCM of several numbers

Enter two or more integers, or paste a column from a spreadsheet. Spaces, commas and line breaks separate values, so type `1200` for one thousand two hundred. The calculator updates both answers as you type. Expand **Calculation steps** to see how each new number changes the results.

Try `12, 18, 24`. The greatest common divisor (GCD), also called the greatest common factor (GCF) or highest common factor (HCF), is **6**. The least common multiple (LCM) is **72**.

## When do I use the GCD or the LCM?

**Making equal groups.** With 12 pencils, 18 stickers and 24 cards, you can fill at most 6 identical bags using everything. Each bag gets 2 pencils, 3 stickers and 4 cards. The GCD is the largest number that divides all three quantities evenly.

**Finding the next shared time.** Three buses leave together and run every 12, 18 and 24 minutes. The first time they leave together again is 72 minutes later. For positive integers, the LCM is the smallest positive multiple they share. It also gives the least common denominator for fractions such as `1/12`, `1/18` and `1/24`. Use the [Fraction Calculator](/tools/fraction-calculator/) to add two at a time or simplify the result.

## How the calculation works

Euclid's algorithm finds the GCD by taking remainders. For 18 and 12, `18 = 1 × 12 + 6` and `12 = 2 × 6 + 0`. The last nonzero remainder is 6. Divide one number by 6 and multiply by the other to find the LCM, `12 ÷ 6 × 18 = 36`.

For the next number, continue each calculation separately. The GCD of 6 and 24 is still 6. To combine **36** and **24** for the LCM, use their own GCD of 12. That gives `36 ÷ 12 × 24 = 72`.

## What about negative numbers and zero?

The calculator uses absolute values, so `-12, 18` gives 6 and 36. A zero makes the LCM zero. The GCD of 0 and 18 is 18. When every input is zero, this calculator returns 0 for both by convention. Integer arithmetic keeps large results exact, including all the digits you copy.
