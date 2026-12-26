## How to generate every combination

Paste one column into each list. Use **Add list** for more options, such as a third column of materials. You can combine up to six lists. Spaces at the ends of each line are trimmed. Repeated entries in the same list count once, but uppercase and lowercase letters stay distinct.

For example, a shop sells shirts in two colors (`BK` and `WH`) and three sizes (`S`, `M`, `L`). With a hyphen between the codes, the six rows are `BK-S`, `BK-M`, `BK-L`, `WH-S`, `WH-M` and `WH-L`. Change the separator to a space for keyword pairs or leave it empty to join codes directly.

## How many rows will I get?

Each row takes one item from every list. Multiply the list lengths to get the row count. Adding two materials to the shirt example gives **2 × 3 × 2 = 12** variants. The last list changes fastest. This operation is called a Cartesian product or a cross join. To count ways of choosing a group from one set, use the [Permutation and Combination Calculator](../permutation-combination-calculator/).

## Copy text or download columns

Copy the joined rows for a text file. The CSV keeps each list in its own column with a header, even when two combinations produce the same joined text. You can rename the columns in the [CSV Editor](../csv-editor/). The export prefixes entries beginning with `=`, `+`, `-` or `@` with an apostrophe to help prevent spreadsheet formulas from running.

Only the first 100 rows appear in the preview. Copy and download include every row within the output limits. All processing stays in this browser.

The preview shortens long items with an ellipsis. CSV protection also applies after a semicolon or tab (`A;=B` → `A;'=B`). Copy the text to keep full items without added apostrophes.
