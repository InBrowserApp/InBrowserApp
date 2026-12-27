## How many visitors does an A/B test need?

Use a recent conversion rate for A. For B, enter the rate that represents the smallest change worth detecting. If 10% of visitors sign up and a 20% relative increase would justify a rollout, enter 10 and 12. The minimum detectable effect (MDE) is **2 percentage points**. A lower target works too.

With 5% significance and 80% power, this example needs about **3,841 visitors per variant**, or 7,682 in total. At 1,000 eligible new visitors a day across both variants, allow at least 8 days for enrollment. Count each visitor once. Leave daily traffic blank if you only need the sample size.

## What power and significance mean

With 80% power, about 80 out of 100 comparable tests would detect a difference if the true rates matched the two inputs. A 5% significance level means about 5 false positives in 100 tests when the rates are equal. Increasing power, lowering the significance level or trying to detect a smaller change requires more traffic.

The estimate assumes one binary outcome per independent visitor, random assignment in equal proportions and a fixed sample size. Allow time for visitors to convert after enrollment and consider weekly traffic patterns. Repeatedly checking results and stopping at the first small p-value increases the false-positive rate. Use the [A/B test significance calculator](../ab-test-significance-calculator/) after collecting the planned observations.

## Sample size formula for two proportions

Let `a` and `b` be the two rates as proportions and `m = (a + b) / 2`. For each variant, round the following expression up to a whole visitor.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

The standard normal quantiles are taken at `1 − α/2` for z₁ and at the desired power for z₂. This two-sided normal approximation uses no continuity correction. If either group expects fewer than 10 conversions or non-conversions, the estimate is withheld. For the precision of a single survey proportion, use the [survey sample size calculator](../survey-sample-size-calculator/).
