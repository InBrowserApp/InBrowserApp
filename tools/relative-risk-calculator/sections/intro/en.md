## How to calculate relative risk from a 2×2 table

Compare two independent groups observed over the same period. Enter the number of events in the first column and the number without the event in the second. Count each observation once. Group B is the reference. You can paste a two-row range from a spreadsheet without labels or totals. Calculations stay in your browser.

For example, suppose 20 of 100 orders from warehouse A arrived late, compared with 10 of 100 from warehouse B. Load the example or paste these counts.

```text
20 80
10 90
```

The risk of a late delivery is 20% in A and 10% in B. The relative risk is 2, so a late delivery was twice as likely in A. The absolute difference is 10 percentage points. Swapping the rows gives a risk ratio of 0.5 and a difference of −10 percentage points.

## Risk ratio vs. odds ratio

Risk divides the event count by the group total. Odds divide events by non-events. In the example the odds ratio is `(20/80)/(10/90) = 2.25`. The odds are 125% higher, while the risk is 100% higher. The two ratios can differ substantially for common outcomes.

If observations were selected by outcome, as in a case-control study, the row proportions generally cannot estimate population risks. Use the odds ratio for that design. For paired observations on the same subjects, consider [McNemar’s test](../mcnemar-test-calculator/).

## Reading the 95% confidence intervals

The calculator uses the Katz log method for relative risk and the Woolf log method for the sample odds ratio. Each interval is calculated on the log scale and transformed back. In the example the approximate intervals are 0.987 to 4.05 for RR and 0.994 to 5.09 for OR. Both include 1, so the data are compatible with no difference despite the point estimates.

A zero cell suppresses both intervals. The calculator keeps the original counts without adding 0.5. For small independent samples, [Fisher’s exact test](../fishers-exact-test-calculator/) provides an exact test of association. To estimate a single event rate, use the [confidence interval calculator](../confidence-interval-calculator/).
