## When to use the Friedman test

Use the Friedman test when the same people rate three or more designs or when you measure the same items under several conditions. The outcome can be an ordered rating or a numerical measurement. Rows must be independent of one another. Under the null hypothesis, the condition labels are interchangeable within each row.

Paste a rectangular range from a spreadsheet. Keep the conditions in the same order for every subject. Remove headers and ID columns, use your local decimal separator and check any missing measurements against the source. A zero counts as a measurement. The calculator runs locally and requires complete rows.

## Example with tied ratings

Load the example to compare three designs rated by 12 people. The first person gave scores of 2, 4 and 4. The lowest score gets rank 1. The tied scores share ranks 2 and 3, so each receives 2.5. After ranking each row separately, the mean ranks are 1.125, 2.083 and 2.792.

The tie-corrected statistic is Q ≈ 17.522 with 2 degrees of freedom. The approximate p-value is 0.000157 and Kendall’s W is about 0.730. The third design tends to receive higher ratings. The overall test alone cannot tell you which pairs differ.

## Reading the results

- Q measures how far the rank sums depart from equal totals. The approximate p-value comes from the upper tail of a chi-square distribution with one fewer degree of freedom than the number of conditions.
- Kendall’s W divides Q by the number of rows times the degrees of freedom. It ranges from 0 for equal rank sums to 1 for complete agreement in the ordering. If every row is tied throughout, there is no ordering to test.
- With few rows, few conditions or many ties, check the approximation with a permutation test that shuffles labels within rows. The warning follows the [SciPy sample size guidance](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

For two paired conditions, consider the [Wilcoxon signed-rank test](../wilcoxon-signed-rank-test-calculator/). For multiple follow-up comparisons, adjust for multiple testing using a method such as Holm’s. For independent groups, use the [Kruskal–Wallis test](../kruskal-wallis-test-calculator/).
