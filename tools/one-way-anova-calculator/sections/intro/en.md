## Compare several group means

Use a one-way analysis of variance (ANOVA) to compare a numeric outcome across independent groups defined by one factor. For example, compare exam scores from three classes taught with different methods. Paste one group per column, with no header row. Each group needs at least two values. Group sizes can differ. Blank spreadsheet cells are skipped in their own column.

## Read the ANOVA table

In the example, the groups are `1, 2, 3`, `3, 4, 5` and `5, 6, 7`. Their means are 2, 4 and 6. The null hypothesis is that all population means are equal.

The between-group sum of squares (SS) is 24 and the within-group SS is 6. Divide each by its degrees of freedom (df) to get its mean square (MS). With three groups and nine observations, the degrees of freedom are 2 and 6. Dividing the two mean squares gives **F(2, 6) = 12** and a right-tail **p-value of 0.008**.

Eta squared (η²) is the between-group SS divided by total SS. Here, 24 / 30 = 0.8, so group membership accounts for 80% of the observed variation. This alone does not establish causation.

## When is this test appropriate?

The classical F test assumes independent observations, approximately normal residuals and equal population variances. Compare the sample standard deviations and check for outliers, especially when group sizes differ. For two independent groups with unequal variances, use the [Welch two-sample t-test](../two-sample-t-test-calculator/). For before and after measurements on the same people, use the [paired t-test](../paired-t-test-calculator/).

A small p-value is evidence that at least one mean differs. It does not identify which groups differ. Use a multiple-comparison procedure such as Tukey’s test to investigate individual pairs.
