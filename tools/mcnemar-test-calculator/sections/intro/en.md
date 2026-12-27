## When to use McNemar’s test

Use this test when each person or item has two yes/no outcomes. For example, compare answers to the same question before and after a workshop. Pairs should be independent of one another. Include only complete pairs. Separate totals for the two occasions cannot tell you how many people changed their answers.

You can also compare two classifiers on the same test set. Use the first model for rows and the second for columns. Count a correct prediction as Yes and a mistake as No. A [confusion matrix](../confusion-matrix-calculator/) for each model alone cannot tell you whether they missed the same cases.

## How to enter a paired table

Paste these two rows into any cell or load the example. The first row contains people who answered Yes before. The first column contains those who answered Yes after.

```text
18  2
12  18
```

Of 50 people, 18 said Yes both times and 18 said No both times. Two changed from Yes to No, while 12 changed from No to Yes. The share answering Yes rose from 40% to 60%, a gain of 20 percentage points.

## How the exact p-value is calculated

Let `b` count Yes to No and `c` count No to Yes. Under the null hypothesis of equal marginal proportions, either direction is equally likely among the pairs that changed. With `X ~ Binomial(b + c, 0.5)`, the two-sided p-value is `min(1, 2 × P(X ≤ min(b, c)))`.

Here 14 pairs changed and the smaller count is 2, giving `p ≈ 0.01294`. This is evidence against equal proportions. It does not establish that the workshop caused the change. When nobody changes, the calculator shows the percentages and leaves the p-value blank.

The exact test works even with few discordant pairs. Software using a chi-square approximation, with or without a continuity correction, may give a different result. For two independent groups with binary outcomes, use [Fisher’s exact test](../fishers-exact-test-calculator/). For paired numerical measurements, consider the [paired t-test](../paired-t-test-calculator/).
