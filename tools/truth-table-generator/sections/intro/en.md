## Generate a truth table from a formula

Enter one expression using single letters from A to Z. Lowercase and uppercase letters refer to the same variable. The generator lists every combination in alphabetical column order, with `0` for false and `1` for true. With n distinct variables there are 2ⁿ rows, so three variables give eight rows.

For example, `P → Q` is false only when P is true and Q is false. Load the example `(P → Q) ↔ (¬P ∨ Q)`. The two sides match on every row, so the result is always true. Show intermediate columns to compare the two sides. Copy the visible columns as tab-separated text to paste into a spreadsheet.

## Logical operators and order of evaluation

Use the symbol buttons or type the following shortcuts, listed from highest to lowest precedence.

- **NOT** — `¬`, `!`, `~` or `NOT` reverses the truth value.
- **AND** — `∧`, `&`, `&&` or `AND` requires both inputs to be true.
- **Exclusive OR** — `⊕`, `^` or `XOR` is true when the inputs differ.
- **OR** — `∨`, `|`, `||` or `OR` requires at least one true input.
- **Implication** — `→`, `->` or `=>` is false only for a true premise and a false conclusion.
- **Equivalence** — `↔`, `<->`, `<=>` or `IFF` is true when both values match.

Parentheses override the order. Implication groups from the right, so `P → Q → R` means `P → (Q → R)`. Separate word operators from letters with spaces. Write `A AND B` rather than `AB`.

## How to read the result

A **tautology** such as `P ∨ ¬P` is always true. A **contradiction** such as `P ∧ ¬P` is always false. A **contingency** such as `P ⊕ Q` has both true and false rows.

If you already have output values and want a simpler expression, use the [Karnaugh Map Solver](/tools/karnaugh-map-solver/). To test a circuit with gates and switches, try the [Logic Circuit Simulator](/tools/logic-circuit-simulator/).
