## Compare a sample mean with a target

A one-sample t-test asks whether the mean of a population differs from a specified value when the population standard deviation is unknown. Paste the observations or enter the sample size, mean and sample standard deviation. Use the standard deviation calculated with `n − 1` in the denominator of the variance. All calculations run in your browser.

Suppose a delivery team wants to check a 30-minute target. Eight delivery times in minutes are `29 30 31 32 32 33 34 35`. Their mean is 32 and their sample standard deviation is 2. The difference is **2 minutes**. With 7 degrees of freedom, the t statistic is about 2.828 and the two-sided p-value is about 0.0255. The two-sided 95% confidence interval for the population mean is about 30.33 to 33.67 minutes.

## One-tailed or two-tailed?

Choose the alternative before looking at the data. Use the two-sided test if a difference in either direction matters. If the original question was whether the mean exceeds 30 minutes, the upper-tail p-value is about 0.0127. Testing for a mean below 30 gives about 0.9873. Changing the alternative changes the p-value. The interval shown always uses both tails.

The standard error is `s / √n`. Divide the sample mean minus the target by this standard error to get t. Under the null hypothesis and the test assumptions, the p-value measures how often a statistic at least as extreme in the chosen direction would occur. A large p-value does not establish equality.

## When to use another test

Observations should be independent. With small samples, check for strong skew and outliers and use the test only if the population is approximately normal. For two independent groups, use [Welch’s t-test](../two-sample-t-test-calculator/). For two measurements on the same units, use the [paired t-test](../paired-t-test-calculator/). To estimate a mean without testing a target, use the [confidence interval calculator](../confidence-interval-calculator/).
