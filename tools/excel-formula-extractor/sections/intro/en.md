## Find formulas across an Excel workbook

Choose an XLSX or XLSM file to list cell formulas, including those on hidden worksheets. Narrow the list to one sheet or search for text such as `SUM(`, `#REF!` or a cell address. The search matches parts of the formula or address. It does not trace dependencies.

For example, if a budget shows `1500` in `B4`, you can check whether it contains `=SUM(B2:B3)`. A manually typed total will not appear in the list. Use [Spreadsheet Viewer](../xlsx-viewer/) to inspect the surrounding cells or [Compare Excel Workbooks](../compare-excel-workbooks/) to check what changed between versions.

## Copy a formula or export the matches

Copy a single formula with its leading `=`. Pasting into a spreadsheet can run the formula, so check it first. The CSV includes every match, even those below the visible list. It adds a leading apostrophe to formula text so you can inspect it as text.

## How to read saved results

The workbook stays in your browser. The tool does not run macros or recalculate formulas. Saved results can be missing or stale. To refresh them, recalculate and save the workbook in Excel.

Formulas use the file's function names and separators, which can differ from your Excel settings. Shared formulas are reconstructed, so check quoted text like `"Q1"` that resembles a cell address. Array formulas may appear only at the starting cell. The list excludes defined names and conditional formatting rules.
