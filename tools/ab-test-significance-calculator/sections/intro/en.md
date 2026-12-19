## How to compare two conversion rates

Use one row of data per group. For a signup test, enter the number of unique visitors assigned to each version and how many of them signed up. Use the same observation window and definition of conversion in both groups. A visitor who signs up twice still counts once.

In the example, 100 of 1000 visitors convert on A and 120 of 1000 on B. The rates are 10% and 12%.

- **Absolute difference** means B minus A. The increase is 2 percentage points.
- **Relative change** divides the difference by A. The increase is 20%. When A is zero this ratio is undefined, but the point difference still works.

## Is the difference statistically significant?

The two-sided z-test asks whether the rates differ in either direction. Under the hypothesis of equal conversion probabilities, pool the converted visitors across both groups and divide by the total visitors to get r. For group sizes nA and nB, the standard error is `√(r × (1 − r) × (1/nA + 1/nB))`. Divide the difference in proportions by this error to get z.

The p-value is the probability, under that hypothesis, of a test statistic at least as extreme in either direction. In the example it is about 0.153, above the 0.05 threshold. The data do not establish a difference. This does not prove the versions perform equally. A statistically significant change can also be too small to justify a rollout.

## When to use this test

Use independent, randomly assigned groups and a single comparison planned in advance. Repeatedly checking and stopping as soon as p drops below 0.05 increases false positives. Multiple variants or metrics also require adjustments.

For each group, multiply its size by r and by (1 − r) to get the expected counts of conversions and non-conversions under equal rates. This calculator skips the z-test if any observed or expected count is below 10. For sparse counts consider Fisher’s exact test. For more about normal tail probabilities, explore the [probability distribution calculator](/tools/probability-distribution-calculator/).
