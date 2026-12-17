## Enter a system of linear equations

Choose 2 × 2 for two equations in x and y, or 3 × 3 for three equations in x, y and z. Move all variable terms to the left and constants to the right. Enter the coefficients in the same order for every row. For `x − 2y = 5`, enter `1`, `-2` and `5`. Use 0 for a missing variable. Enter fractions such as `1/3` to avoid rounding.

Suppose a shop sold seven tickets. Each child ticket costs 2 and each adult ticket costs 3. Total sales were 18. With x child tickets and y adult tickets, the equations are `x + y = 7` and `2x + 3y = 18`. The solution is three child tickets and four adult tickets. Check both totals by substitution. The ticket count is `3 + 4 = 7` and the revenue is `2 × 3 + 3 × 4 = 18`.

## Follow the elimination steps

The augmented matrix has one row per equation. The last column contains the right-hand sides. Gauss–Jordan elimination swaps rows, divides a row by a nonzero number or adds a multiple of one row to another. Each operation preserves the solutions.

For the ticket example, `R2 ← R2 − 2 × R1` means subtract twice the first row from the second. This leaves `y = 4`. Subtracting that value from 7 gives `x = 3`.

## How many solutions are there?

- **One solution** means every variable has a fixed value.
- **No solution** means a row gives a contradiction such as `0 = 3`.
- **Infinitely many solutions** means at least one variable is free and there is no contradiction. In `x + y = 7` and `2x + 2y = 14`, choose any real value t for y. Then `x = 7 − t`.
