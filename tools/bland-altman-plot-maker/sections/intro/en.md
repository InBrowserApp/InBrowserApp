## How do I read a Bland–Altman plot?

Use two methods to measure the same quantity in the same units. Paste one independent pair per line, with method A first. The horizontal axis shows the mean of each pair. The vertical axis shows the signed difference. A positive value for `A − B` means A reads higher.

The first example pair is 21 and 20. Its point is at a mean of 20.5 and a difference of 1. Switching to `B − A` changes the difference to −1 and leaves the mean unchanged. The CSV keeps the original line numbers so you can trace a point back to its readings.

## How are the 95% limits of agreement calculated?

The bias is the mean of the differences. Calculate their sample standard deviation using `n − 1` in the denominator. The lower and upper limits are the bias minus and plus 1.96 times that standard deviation.

In the ten example pairs, the bias is 1 and the standard deviation is 2. The limits run from −2.92 to 4.92. The last pair has a difference of 6, above the upper limit. Check the source readings and how they were taken before deciding whether to exclude a pair.

## Can the two methods be used interchangeably?

Even highly correlated readings can differ by a fixed amount. Decide how much disagreement is acceptable for your use before looking at the plot. Compare that tolerance with both limits. A small bias can hide large differences between individual readings.

These limits estimate where about 95% of individual differences would fall if the differences are approximately normal and their mean and spread stay stable across the range. They are distinct from a confidence interval for the bias. Estimates from small samples can be imprecise. A slope or a widening fan of points calls for a closer look. Repeated measurements of the same item require an analysis that accounts for their dependence.
