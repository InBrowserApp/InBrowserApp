## How to find the expected value of a probability distribution

Enter one possible outcome and its probability on each line. You can paste two spreadsheet columns without headers or thousands separators. Use a minus sign for a loss. A probability of `1/4` can also be written as `0.25` or `25%`. Include the percent sign if you mean a percentage.

The expected value **E(X) = Σ x · P(x)** is the long-run mean. Multiply each outcome by its probability and add the contributions. Each trial produces one outcome, so the mean need not be a possible result of a single trial.

## Example with one missing probability

Suppose a small stall loses 20 on a quiet day, earns 10 on an ordinary day and earns 60 on a busy day. Enter these three lines using `?` for the chance of a busy day.

```text
-20 25%
10 1/2
60 ?
```

The known probabilities add up to 0.75. The remaining probability is **0.25**, so the three contributions are −5, 5 and 15. The expected daily profit is **15**, even though the stall never earns exactly 15 on any one day.

## What do variance and standard deviation tell me?

Variance is the probability-weighted mean of the squared distances from E(X). In this example, **Var(X) = 825**. Its square root, the standard deviation, is about **28.72** in the same units as profit. Two choices with the same expected value can have very different spreads.

The calculator checks the total using exact fractions before rounding displayed results. For three equally likely outcomes, enter `1/3` three times. Three entries of `0.333` add up to only 0.999. If you have relative weights or counts, use the [weighted average calculator](../weighted-average-calculator/). For probabilities from a normal, binomial or Poisson model, use the [probability distribution calculator](../probability-distribution-calculator/).
