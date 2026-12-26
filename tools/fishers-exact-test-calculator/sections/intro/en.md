## When to use Fisher’s exact test

Use this test to compare two independent groups when each observation has one of two outcomes. It works with small counts, including zero cells, where the [chi-square approximation](../chi-square-test-calculator/) can be unreliable. Count each observation once. Paired responses from the same people before and after a change require a paired method such as McNemar’s test.

## How to enter a 2×2 contingency table

Suppose 1 of 10 customers in group A renewed a subscription, compared with 11 of 14 in group B. Enter renewals under **Yes** and nonrenewals under **No**. Paste these two rows into any cell or load the example.

```text
1   9
11  3
```

The sample odds ratio is `(1 × 3) / (9 × 11)`, about **0.0303**. This compares odds, not the percentages who renewed. A zero numerator gives 0 and a zero denominator gives ∞. No correction is added. Software reporting a conditional estimate of the odds ratio can give a different number.

## How to interpret the p-values

With the row and column totals fixed, the number of renewals in A follows a hypergeometric distribution under independence. The two-sided p-value sums the probabilities of all tables as likely as the observed table or less likely. Here **p ≈ 0.00275946**. This is evidence of an association, but it does not show what caused the difference.

Use a one-sided test only if you chose the direction before seeing the data. For lower odds in A, count tables with at most one renewal in A. For higher odds, count those with at least one. Both tails include the observed table. For larger experiments where the goal is to measure conversion lift, try the [A/B test calculator](../ab-test-significance-calculator/).
