## When to use a two-sample t-test

Use Welch’s t-test to compare the means of two independent groups, even if their sizes or variances differ. For example, compare exam scores from two groups of students. If the same students took both tests, use a paired test instead. Observations must be independent within each group too. With small samples, look for roughly normal distributions without strong outliers.

Enter each group’s size, mean and **sample standard deviation** (using `n − 1`). If you have individual scores, calculate these summaries separately with the [standard deviation calculator](../standard-deviation-percentile-calculator/). Both sample deviations must be positive here.

## Reading the p-value and confidence interval

Suppose 30 students in A averaged 85 points with a standard deviation of 10. In B, 25 students averaged 79 with a standard deviation of 12. The observed difference is **6 points**. The 95% confidence interval for the population mean difference runs from about −0.07 to 12.07 points.

The standard error is `SE = √(10²/30 + 12²/25)`. Dividing 6 by this error gives `t ≈ 1.99`. Welch’s formula gives about 46.83 degrees of freedom. Under equal population means and the test assumptions, the probability of seeing a t statistic at least this extreme in either direction is about **5.25%**.

At a 5% significance level, this result falls short of rejecting equal means. The interval includes zero and also allows for a substantial advantage for A. The test does not establish equivalence. To estimate a single population mean, use the [confidence interval calculator](../confidence-interval-calculator/).
