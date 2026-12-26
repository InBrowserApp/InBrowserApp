## Round a column of numbers

Paste one number per line and choose the number of decimal places. Use zero places for whole numbers. With two places, `7.5` becomes `7.50`. Copy the results back into your spreadsheet in the same order. Blank rows stay in place.

## Round to a multiple

Choose a step of `10` to round to tens, or `0.05` for prices in five-cent increments. With the default rule, `2.975` is exactly halfway between `2.95` and `3.00` and rounds to `3.00`. The calculator compares decimal values exactly, so floating-point approximations do not change which side of a tie wins.

## What happens at a tie or below zero?

At two decimal places, rounding ties away from zero gives `1.01` for `1.005` and `-1.01` for `-1.005`. Ties to even selects the even multiple of the step, giving `1.00` and `-1.00` here.

When rounding `-2.7` to a whole number, rounding up gives `-2` and rounding down gives `-3`. Rounding toward zero drops the fraction for either sign.

For measurements where precision depends on the first nonzero digit, use the [significant figures calculator](../significant-figures-calculator/). Convert powers of ten to plain decimals with the [scientific notation converter](../scientific-notation-converter/).
