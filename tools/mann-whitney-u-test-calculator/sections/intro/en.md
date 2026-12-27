## When to use the Mann–Whitney U test

The Mann–Whitney U test, also called the Wilcoxon rank-sum test, compares two independent samples using the order of the observations. For example, compare satisfaction ratings from two groups of customers. Enter each response once, including repeated scores. Use the same scale for both groups.

The null hypothesis is that both groups come from the same distribution. The test is sensitive to a tendency for one group to have larger values. Interpreting a difference as a shift in medians requires similar distribution shapes and spreads. A large p-value does not establish that the groups are equivalent.

## Reading U and the effect size

Try A = `5 7 8 9 10` and B = `1 2 3 4 6`. Of the 25 pairs containing one observation from each group, A is higher in 24. The calculator gives **U(A) = 24**, **U(B) = 1**, a two-sided p-value of about **0.01587** and a rank-biserial correlation of **0.92**.

Each tie contributes half a point to each group. Some tables report only the smaller U. Here the sign of `2 × U(A) / (nA × nB) − 1` shows the direction of the effect. Positive values favor higher scores in A. Choose a one-sided hypothesis before examining the results.

## How p-values are calculated

With up to 40 observations in total, the calculator pools the ranks, assigns average ranks to ties and counts every possible group assignment of the original sizes. The two-sided p-value is twice the smaller inclusive tail probability, capped at 1. Other software may handle ties differently.

For larger samples it uses a normal approximation with a tie adjustment and a continuity correction of 0.5. Use caution if one group is small or many observations share a rank. If every observation is equal, the ranks have no variation.

For a comparison of independent means, see the [two-sample t-test](../two-sample-t-test-calculator/). For repeated measurements on the same people, consider the [paired t-test](../paired-t-test-calculator/) if the differences are approximately normal, or a Wilcoxon signed-rank test for symmetric differences.
