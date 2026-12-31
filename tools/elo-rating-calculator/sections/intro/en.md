## How many Elo points can you gain or lose?

Enter the two ratings before the game and choose a K-factor for each player. Read across the row for a win by A, a draw or a win by B. Each cell shows the new rating and the change in points. Swap the players to compare the same matchup from the other side.

For example, if A has 1600 points and B has 1400, A’s expected score is about **75.97%**. With K set to 20 for both, A gains **4.81** points for a win, loses **5.19** for a draw or loses **15.19** for a defeat. B’s change is equal and opposite when the K-factors match.

## Expected score and the Elo formula

For ratings A and B, the expected score for A is `E = 1 / (1 + 10^((B − A) / 400))`. The other player’s expectation is `1 − E`. Two equally rated players each expect half a point. If draws are possible, this expectation includes half the probability of a draw, so it cannot tell you the win probability on its own.

A win scores 1, a draw 0.5 and a loss 0. The rating change is `K × (score − E)`. Add it to the starting rating. A higher K makes the rating move more for the same result. With different K-factors, the points gained and lost can differ.

## Which K-factor should you use?

Use the value set by your club or competition. The example uses 20. This calculator applies the 400-point scale without capping rating differences. It rounds the displayed values to two decimal places after calculation. A tiny change may round to zero.

Official chess ratings can use scoring tables, caps and updates over a rating period. Some online platforms use Glicko or other systems. For a club event, you can also make a [tournament schedule](../tournament-bracket-scheduler/) and use the [chess clock](../online-chess-clock/).
