## How to calculate a confidence interval for a mean

For independent measurements with unknown population standard deviation, enter the sample size, mean and **sample** standard deviation (computed with `n − 1`). If you have the individual values, use the [standard deviation calculator](../standard-deviation-percentile-calculator/) first.

Suppose 25 deliveries took an average of 40 minutes with a sample standard deviation of 5 minutes. The standard error is `5 / √25 = 1` minute. At 95% confidence with 24 degrees of freedom, the critical t value is about 2.064. Adding and subtracting the margin of error gives **37.94 to 42.06 minutes** for the population mean. Individual deliveries may take much longer. For small samples the t method assumes an approximately normal population. Strong skew or outliers can distort the result.

## Estimating a proportion from counts

If 60 of 100 respondents answered yes, enter 100 and 60. The observed proportion is 60%, and the 95% Wilson score interval is approximately **50.20% to 69.06%**. Use independent observations with two possible outcomes and a common probability of success.

Wilson limits stay between 0% and 100% even with small counts. With zero successes in 10 trials, the upper 95% limit is still about 27.75%. A simple symmetric interval based on the observed proportion would give zero width here.

## What does 95% confidence mean?

Over many comparable random samples, about 95% of intervals calculated this way would contain the true population value under the model assumptions. Actual coverage can vary, especially for discrete counts. The percentage describes the procedure. It does not tell you what fraction of observations fall inside the interval.

Increasing confidence widens the interval for the same data. Larger samples generally narrow it, but cannot correct selection bias. To plan a survey for a desired margin of error, use the [survey sample size calculator](../survey-sample-size-calculator/).
