## How to check a Sudoku without seeing the answer

Select a square and use the number pad or your keyboard to enter a digit. Use the arrow keys to move and Backspace or Delete to erase. Choose **Check puzzle** to find out whether there is exactly one solution. The grid stays as you entered it.

For a single hint, select an empty square and choose **Reveal one cell**. If the selected square is filled, the solver uses the next empty square. Choose **Solve Sudoku** to see the entire answer. You can return to the original clues after either action.

## Paste a puzzle as text

Use one line of 81 characters or nine rows of nine. Start at the top left and read each row from left to right. Use `0` or `.` for a blank. Spaces and line breaks are ignored. For example, `53..7....` and `530070000` describe the same first row.

Load the grid to replace the current puzzle. You can copy a completed solution as nine lines of digits.

## What the results mean

A standard Sudoku uses the digits 1 through 9 exactly once in every row, column and 3×3 box. A repeated digit marks a direct conflict. A puzzle can also have no solution without any obvious repeats, so check the clues against the source if a contradiction appears.

A unique solution means every empty square has only one possible value across all valid completions. If several solutions exist, the solver leaves the puzzle unchanged. Check whether you missed a clue when entering it.

The search tries possible placements and stops after finding a second solution. A search limit keeps difficult inputs from blocking the page. Reaching the limit leaves the result undecided. The solver runs in your browser and uses standard rules only. It does not apply extra constraints such as diagonals or Killer Sudoku cages.
