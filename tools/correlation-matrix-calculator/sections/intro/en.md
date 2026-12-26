## How to calculate a correlation matrix

Copy columns from a spreadsheet, including the names in the first row. Each row should describe one observation, such as sales and weather on the same day. Omit dates, IDs and other labels. If your data has no headings, turn off the first-row option to use A, B, C and so on. For decimal commas, separate columns with tabs or semicolons.

Read the cell where two variables meet. In the example, temperature and cold drink sales have a Pearson correlation of about **0.951** across six days. Temperature and hot drink sales have a correlation of **−0.922**. The two halves of the table mirror each other. The diagonal compares each column with itself.

## Pearson or Spearman?

**Pearson’s r** measures linear association. It divides the sum of the products of paired deviations from the means by the square root of the product of the two sums of squared deviations. A single outlier can change the result considerably. Use the [Linear Regression Calculator](../linear-regression-calculator/) to inspect a pair on a scatter plot.

**Spearman’s ρ** measures how consistently one variable rises or falls as the other increases. It applies Pearson’s formula to ranks. Equal values share their average rank. The two days at 22 degrees in the example share rank 4.5 when compared with cold drink sales.

## What do the colors and sample sizes mean?

Values near +1 indicate a strong positive relationship and values near −1 a strong negative one. Zero can still hide a curved relationship. Correlation alone cannot establish cause and effect.

Each cell uses only rows with both values present. Ranks are recalculated for those rows. The missing visitor count reduces the sample size for those pairs to five. With only two observations and variation in both variables, the coefficient is always +1 or −1, so check **n** before drawing conclusions. A constant column has no defined correlation.

Copy the coefficients into a spreadsheet or download a CSV. Exports include the column names and leave undefined values empty. To compare the spread of each variable, use the [Box Plot Maker](../box-plot-maker/).
