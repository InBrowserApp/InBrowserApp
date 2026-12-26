## When to use a paired t-test

Use a paired t-test to compare two scores for the same student, readings from two instruments on the same items or measurements from deliberately matched pairs. Each row must refer to the same pair. Sorting the columns separately destroys that relationship. For unrelated groups, use the [independent two-sample t-test](../two-sample-t-test-calculator/).

Paste two numeric columns without a header. Each row contains the before value followed by the after value. If one measurement is missing, check the source data. Never shift the remaining values up to fill a gap. The test uses only complete pairs.

## Example with before and after scores

In the example, the first score changes from 68 to 72, a difference of +4. The eight differences are 4, 2, −1, 5, 3, 1, 2 and 0. The mean increase is 2 points, with a 95% confidence interval of about 0.33 to 3.67 points.

The test gives `t = 2.828` with 7 degrees of freedom and a two-sided p-value of about 0.0255. Reversing the columns changes the signs of the mean difference and t statistic. The interval becomes about −3.67 to −0.33 and the p-value stays the same.

## Formula and interpretation

For each row, subtract the first measurement from the second. Let `n` be the number of pairs, `d` the mean of the differences and `s` their sample standard deviation. The standard error is `s / √n`. Divide the mean difference by that standard error to obtain `t`. The 95% interval extends one critical t value times the standard error on either side of the mean, using `n − 1` degrees of freedom.

The test assumes independent pairs. With small samples, check that the **differences** are roughly normally distributed without strong outliers. If every difference is identical, the standard error is zero and the test cannot be calculated.

Under these assumptions and a population mean difference of zero, the p-value is the probability of a t statistic at least as far from zero in either direction. Use the estimated change and its [confidence interval](../confidence-interval-calculator/) to judge the size and uncertainty of the effect. A small p-value alone cannot establish causation.
