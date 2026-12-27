## Check a CSV before importing it

Paste cells from a spreadsheet or open a UTF-8 CSV or TSV file. Confirm the separator and turn off the header option if the first row contains data. The profile covers every accepted data row, up to 256 KiB, 100 columns and 50,000 cells including headers. Blank lines are skipped. A row with separators but no values still counts.

## Distinct values versus values seen once

Suppose a column contains `A7`, `B8`, `A7` and one empty cell. The empty count is **1 of 4 (25%)**. There are **2 distinct values** because A7 counts once in that total. Only **1 value appears once**, B8. Expand the column to see the five most frequent nonempty values, with ties in order of first appearance.

Values are compared as exact text. `01` and `1` differ, as do uppercase and lowercase letters. Spaces are preserved, so a cell containing only spaces is not empty. Literal `NULL` and `N/A` are also counted as text.

## Can this column be a key?

Before you [join CSV files](/tools/join-csv-files/), check whether the distinct count equals the number of data rows. If so, every row has a different nonempty value in that column. Repeated IDs can be valid in an order history. Inspect them in the [CSV editor](/tools/csv-editor/) before [removing duplicates](/tools/csv-duplicate-remover/).

Copy or download the summary to share counts without including sample values. The report includes column names, so check them for sensitive information before sharing.
