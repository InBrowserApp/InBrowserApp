## When does order matter?

Enter the number of distinct items **n** and how many you want to select **r**. Both counts update as you type. To decide which one to use, ask whether swapping two selected items changes the outcome.

- **Combinations (nCr).** Choose 3 people from 10 for a team. The same three people form one team in any order. There are **120** possible teams.
- **Permutations (nPr).** Award gold, silver and bronze to 3 of the same 10 people. Swapping gold and silver changes the result. There are **720** possible podiums.

Without repetition, the first place has 10 choices, the second 9 and the third 8. That gives `10 × 9 × 8 = 720`. Each team appears in `3! = 6` orders, so dividing by 6 gives 120. In general, `nPr = n! / (n − r)!` and `nCr = nPr / r!`. The exclamation mark denotes a factorial, with `0! = 1`.

## What if an item can be chosen more than once?

Turn on **Allow repetition** to reuse items. A three-digit code using digits 0 through 9 has `10³ = 1000` possibilities, including 000. For ordered choices the formula is `n^r`. For unordered choices, such as three scoops from ten ice cream flavors, use `C(n + r − 1, r)`. That gives `C(12, 3) = 220` flavor combinations.

Selecting zero items gives one possibility, the empty selection. All results are exact integers. Copy either count to keep every digit. To calculate the probability of a specific number of successes in independent trials, use the binomial option in the [Probability Distribution Calculator](/tools/probability-distribution-calculator/).
