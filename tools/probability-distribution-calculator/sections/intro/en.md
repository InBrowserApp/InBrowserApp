## Choose a probability distribution

Use the **normal distribution** for a continuous variable modeled by a bell-shaped curve. Its mean `μ` locates the center and its standard deviation `σ` controls the spread. The standard normal distribution uses `μ = 0` and `σ = 1`.

Use the **binomial distribution** to count successes in `n` independent trials with the same success probability `p`. Use the **Poisson distribution** to count events in a specified time or space interval when events occur independently at a constant average rate. Its parameter `λ` is the expected count in that interval.

## Enter the event and its bounds

Choose **At most** to find `P(X ≤ x)`, **At least** to find `P(X ≥ x)`, or **Between** to find `P(a ≤ X ≤ b)`. Enter whole numbers for binomial or Poisson bounds. Those bounds include the endpoints, so between 2 and 4 counts 2, 3, and 4. **Exactly** gives the probability of one count.

For the normal distribution, bounds can be decimals. Since it is continuous, a single point has zero probability and including an endpoint does not change the probability. The result is shown as a probability from 0 to 1 and as a percentage.

## Worked examples

- **Normal.** With `μ = 0` and `σ = 1`, the probability between `−1` and `1` is about `0.68268949`, or `68.268949%`.
- **Binomial.** With `n = 10` and `p = 0.5`, the probability of exactly `5` successes is `0.24609375`, or `24.609375%`.
- **Poisson.** With `λ = 3`, the probability of at most `2` events is about `0.42319008`, or `42.319008%`.
