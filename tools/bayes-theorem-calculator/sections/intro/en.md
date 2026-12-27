## How likely is a real defect after an alert?

Suppose 1% of parts are defective. A scanner flags 90% of defective parts and 5% of good parts. Among 10,000 parts, expect 90 real alerts from 100 defective parts and 495 false alerts from 9,900 good ones. Only 90 of the 585 flagged parts are defective, about 15.38%. Even a small false positive rate matters when good parts are much more common.

## Enter the three probabilities

Use the base rate in the population being tested as the prior probability. The true positive rate is also called sensitivity. If you know specificity, subtract it from 100% to get the false positive rate. For example, 95% specificity means 5% false positives among good parts.

## Bayes’ theorem

Let `A` mean a defect and `B` an alert. The probability of an alert is `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Divide the probability of a defect and an alert by that total to get the posterior probability, `P(A|B) = P(A) × P(B|A) / P(B)`.

If an alert is impossible, the posterior is undefined. Expected counts can be fractional. To estimate the chance of a given number of alerts in independent checks with the same alert probability, use the binomial option in the [probability distribution calculator](../probability-distribution-calculator/).
