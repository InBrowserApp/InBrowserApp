## How to calculate batting average

Divide hits by official at-bats. With 30 hits in 100 at-bats, a hitter bats **.300**. Use the AB column in the box score. Plate appearances also include walks, times hit by a pitch and sacrifices, which do not count as official at-bats.

Enter **all hits** in H. A home run counts as one hit and also goes in HR. The calculator subtracts doubles, triples and home runs from total hits to find singles. If you only know AB and H, use the batting average. The other results assume zero for each blank optional field.

## Reading the batting line

Baseball lists batting average, on-base percentage and slugging percentage in that order. For the example, the line is `.300/.372/.490` with an OPS of **.862**.

- **AVG** = `H / AB`. All hits count equally.
- **OBP** = `(H + BB + HBP) / (AB + BB + HBP + SF)`. With 10 walks, 2 hit-by-pitches and 1 sacrifice fly, the hitter reached base 42 times in 113 qualifying opportunities. Include intentional walks in BB. Sacrifice bunts stay out of this formula.
- **SLG** = `TB / AB`. The example has 19 singles, 6 doubles, 2 triples and 3 home runs, so total bases are `19 + 2 × 6 + 3 × 2 + 4 × 3 = 49`. Walks and stolen bases do not add to TB.
- **OPS** = `OBP + SLG`. The calculator adds the unrounded rates before rounding to three decimal places. Both SLG and OPS can exceed 1.000.

## Combining games

Add the counts from each game before calculating the rates. Going 1 for 2 and then 1 for 4 gives 2 hits in 6 at-bats, or **.333**. Averaging the two game averages would incorrectly give .375.

A hitter with only a walk has an OBP of 1.000 but no official at-bats. AVG, SLG and OPS are undefined in that case. Use the [Tally Counter](../tally-counter/) to count events or the [Online Scoreboard](../online-scoreboard/) to track runs.
