## How do I calculate the Gini coefficient from a list?

Enter each nonnegative observation once, including any zeros. If your spreadsheet already counts repeated values, choose the frequency table option. A row such as `10;2` represents two observations worth 10 each. A frequency of 0 adds no observations. Use the value per observation, not the sum for that group.

The example has five values, 0, 10, 10, 20 and 60. Together they total 100. The **Gini coefficient is 0.52** and the Gini index on the 0–100 scale is 52. Multiplying every value by the same positive factor leaves both results unchanged.

## How do I read the Lorenz curve and decile shares?

The horizontal axis counts observations from the lowest value to the highest. The vertical axis tracks their share of the total. In the example, the lowest 40% account for 10% of the total. The highest 20% account for 60%. The farther the curve falls below the diagonal, the more concentrated the values are.

Each decile covers one tenth of the observations. With five observations the halfway point falls inside the third one. The bottom half therefore accounts for **15%** of the total, including half of the third value. The CSV contains the curve coordinates at each distinct value, starting at the origin.

## Why is the Gini coefficient below 1 when one person has everything?

This calculator uses the population formula. It subtracts twice the area under the Lorenz curve from 1. For a finite set of n equally weighted observations the maximum is `(n − 1) / n`. With five observations, four zeros and one positive value give 0.8. No small-sample correction is applied.

Equal positive values give 0. An all-zero list has no defined shares. Negative values fall outside this calculation, and adding a constant to remove them changes the result. When comparing incomes, keep the time period, population and definition of income consistent.
