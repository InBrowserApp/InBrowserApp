## When to use the Wilcoxon signed-rank test

Compare two measurements on the same people or items, such as scores before and after training. Paste two columns without headers and keep each pair on the same line. Sorting just one column breaks the pairing. For separate groups, use the [Mann–Whitney U test](../mann-whitney-u-test-calculator/), also called the Wilcoxon rank-sum test.

The signed-rank test uses the signs and relative sizes of changes. It assumes independent pairs and a symmetric distribution of differences. Under the null hypothesis, that distribution is centered at zero. If you want to estimate the **mean change** and its confidence interval, consider the [paired t-test](../paired-t-test-calculator/).

## How to read the rank sums

In the example, subtracting the first score from the second gives 4, 2, −1, 5, 3, 1, 2 and 0. Drop the zero and rank the seven absolute differences from smallest to largest. The two changes of magnitude 1 share ranks 1 and 2, so each receives rank 1.5.

The negative change contributes 1.5 to W−. The ranks of the positive changes add up to W+ = 26.5. The smaller sum is W = 1.5 and the exact two-sided p-value is 0.046875. Swapping the columns exchanges W+ and W− and leaves W and the p-value unchanged.

## Why p-values can differ across calculators

For up to 50 nonzero differences, this calculator counts all equally likely sign assignments under the null hypothesis, keeping tied ranks. In the example, 6 of 128 assignments give a smaller rank sum at or below 1.5. With very few pairs, even changes all in the same direction can give a large p-value.

For larger samples, the calculator uses a normal approximation with variance adjusted for ties and a continuity correction of 0.5 toward the mean. Other software may retain zeros when ranking or omit the correction. A small p-value indicates evidence against the null hypothesis. It does not measure the size or practical importance of the change.
