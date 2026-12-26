## What are the odds of rolling a 7 with two dice?

Choose the number of dice, the number of sides on each die and a target sum. The notation `2d6` means two six-sided dice. Each die is fair, rolls independently and has faces numbered from 1 to the number of sides.

Two six-sided dice have **36 equally likely ordered outcomes**. Six give a total of 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) and (6, 1). That gives **6 out of 36**, or about **16.67%**. A total of 12 has only one outcome, (6, 6).

## Exactly, at least or at most?

- **Exactly 7** counts only rolls that total 7.
- **At least 7** includes 7 through 12. This is useful when a game requires a minimum roll to succeed.
- **At most 7** includes 2 through 7. Use it for a roll that must stay at or below a limit.

Both ranges include 7, so each has 21 winning outcomes out of 36. Adding the two probabilities counts 7 twice.

## How the distribution is calculated

The calculator starts with one way to roll each face. For every additional die, it combines each previous sum with every possible face and adds up the counts for matching totals. The bars compare the frequency of each sum with the most frequent sum. Outcome counts are exact and displayed percentages are rounded.

For example, with `4d6` there are 10 ways to roll 22 out of 1,296 possible outcomes, or about 0.77%. For a random roll, try the [Dice Roller](/tools/dice-roller/). To count how often a particular face appears in repeated rolls, use the binomial model in the [Probability Distribution Calculator](/tools/probability-distribution-calculator/).
