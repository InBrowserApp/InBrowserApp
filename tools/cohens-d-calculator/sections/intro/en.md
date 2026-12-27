## How far apart are the groups?

Cohen’s d expresses the difference between two means in standard deviations. Use it to compare independent groups measured on the same scale, for example two classes taking the same exam. Enter each group’s sample size, mean and sample standard deviation. If a paper reports a standard error of the mean instead, multiply it by the square root of the sample size to recover the sample SD for a simple random sample.

Suppose 20 students in group A average 85 points and 20 in group B average 80. Both sample SDs are 10 points. The five-point gap gives `d = (85 − 80) / 10 = 0.5` and Hedges’ g is about 0.4901. Swap the groups to reverse both signs without changing the magnitude. A positive effect need not be desirable when lower scores are better.

## How Cohen’s d and Hedges’ g are calculated

The pooled standard deviation is the square root of the weighted average of the sample variances. Each group’s weight is its sample size minus one. The calculator divides the mean of A minus the mean of B by this pooled SD. If both groups have zero variation, there is no scale to divide by.

Cohen’s d tends to overstate the magnitude of the population effect in small samples. Hedges’ g multiplies d by the correction factor `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, where Γ is the gamma function and `ν = nA + nB − 2`. As the samples grow, the two estimates converge.

## Choosing the right comparison

A pooled scale is easiest to interpret when the populations have similar variability. Judge the effect against differences that matter in your field. An effect size alone does not establish statistical significance. Use [Welch’s t-test](../two-sample-t-test-calculator/) for a confidence interval and a test of the mean difference.

For raw observations, calculate the [sample standard deviation](../standard-deviation-percentile-calculator/) for each group first. For before-and-after scores from the same people, use a [paired t-test](../paired-t-test-calculator/) to assess the changes.
