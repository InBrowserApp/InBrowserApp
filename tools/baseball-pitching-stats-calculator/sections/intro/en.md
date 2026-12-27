## How to read innings pitched

Use the IP column from a baseball or softball box score. Each out counts as one third of an inning. A line of `5.2` means five complete innings plus two outs, or **17 outs**. Use `0.1` for one out and `0.2` for two. Three outs complete the inning, so enter `6.0` after the next out at `5.2`.

To combine games, add the outs first. For example, `5.2` and `1.2` total 22 outs, recorded as `7.1`. Add each of the other counts across the same games and calculate the rates from those totals. Averaging game ERAs gives short appearances too much weight.

## How to calculate ERA and WHIP

For **ERA**, use earned runs (ER) from the official scoring line. The total runs column (R) can include unearned runs. Multiply ER by the league’s ERA basis and divide by innings pitched. With 2 earned runs in 17 outs, a nine-inning ERA is `2 × 9 × 3 / 17 = 3.18`. Choose seven or six if your league uses that basis, even if this particular game lasted longer or ended early.

For **WHIP**, add walks (BB) and hits allowed (H), then divide by innings pitched. Include intentional walks and exclude hit batters. Four hits and two walks in 17 outs give `(4 + 2) × 3 / 17 = 1.059`. Both counts are needed. Enter zero when the pitcher allowed none.

## Reading the other pitching rates

K/9, BB/9 and H/9 show strikeouts, walks and hits allowed per nine innings regardless of the ERA setting. Seven strikeouts in 17 outs give **11.12 K/9**. K/BB divides strikeouts by walks, so seven strikeouts and two walks give 3.50. A dash means a count is missing or the divisor is zero.

You can calculate K/BB from strikeouts and walks alone, even with zero outs or a blank IP field. Rates are rounded only at the end, to three decimal places for WHIP and two for the other stats. Halfway values round up, so `1.125` becomes `1.13` for ERA.

Use the [batting stats calculator](/tools/baseball-batting-stats-calculator/) for the hitters’ side of the box score, or the [online scoreboard](/tools/online-scoreboard/) to keep score during a game.
