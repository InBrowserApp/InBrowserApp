## How to test whether two categories are associated

Use one row for each group and one column for each possible response. Enter counts of independent observations. Each person or item should appear in just one cell. Leave out percentages, headings and totals. You can paste cells directly from a spreadsheet.

Suppose two stores each survey 60 different customers about their preferred delivery option. The columns represent pickup, standard delivery and express delivery, in that order.

```text
30  20  10
10  20  30
```

## How to calculate expected counts and χ²

If store and preference are independent, each expected count equals the row total times the column total divided by the sample size. Here every cell has an expected count of 60 × 40 ÷ 120 = **20**. The expected table follows the same order as your input.

For each cell, divide the squared difference between observed and expected counts by the expected count. The first cell contributes (30 − 20)² ÷ 20 = 5. Adding all six contributions gives **χ² = 20**. The degrees of freedom are (rows − 1) × (columns − 1), which gives **2**.

## What does the p-value mean?

Under independence, the approximate probability of a statistic at least this large is **0.0000454**. This is evidence of an association, but it does not establish a cause. Cramér’s V describes the strength of the association on a scale from 0 to 1. In this example it is about **0.408**.

The calculator uses Pearson’s test without Yates’ continuity correction, so results for a 2 × 2 table can differ from software that applies it. Small expected counts weaken the approximation. Consider Fisher’s exact test for a sparse 2 × 2 table. To compare two group means instead of counts, use the [two-sample t-test](../two-sample-t-test-calculator/).
