## When to use the Kruskal–Wallis test

Use this rank test to compare independent groups on an ordered outcome, such as satisfaction scores from customers at three stores or waiting times at several clinics. It works with ordinal ratings and skewed measurements. Each observation must be independent. For repeated measurements on the same people across three or more conditions, consider the Friedman test instead.

Paste one group per column from a spreadsheet. Remove headers and use the decimal separator for your language. Groups can have different sizes. Leave missing cells blank with tabs so later values stay in the right column. Spaces separate values but cannot mark a missing cell. The calculator requires at least two observations per column and runs in your browser.

## Worked example with tied scores

Load the example to compare three groups of five ratings. The first group has scores 1, 2, 2, 3 and 4. After pooling all 15 scores, the two scores of 2 occupy ranks 2 and 3, so each gets rank 2.5. The three groups have mean ranks of 3.4, 8.1 and 12.5.

The tie-corrected statistic is H ≈ 10.5051 with 2 degrees of freedom. The approximate p-value is 0.00523. At a 5% significance level, this is evidence against the null hypothesis that all groups have the same distribution. A larger mean rank indicates a tendency toward higher values.

## How to interpret H and the p-value

H measures how far each group's mean rank is from the overall mean rank, weighted by group size. The calculator adjusts for tied values and uses the upper tail of a chi-square distribution with one fewer degree of freedom than the number of groups. If all values are equal, there is no rank variation to test.

- The approximation can be unreliable with fewer than five observations in any group or many ties. Consider a permutation test for small samples.
- A low p-value does not identify which pairs differ. For follow-up comparisons, consider Dunn’s test with a multiple-testing adjustment such as Holm’s method.
- A difference in ranks can reflect differences in spread or shape. Interpret it as a shift in medians only when the distributions have similar shapes and spreads. A large p-value does not establish equality.

For two independent groups, the [Mann–Whitney U test](../mann-whitney-u-test-calculator/) offers a two-group comparison. To compare means under the usual normality and equal variance assumptions, use [one-way ANOVA](../one-way-anova-calculator/).
