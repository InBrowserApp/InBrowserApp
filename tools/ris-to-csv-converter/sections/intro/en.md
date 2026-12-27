## How to open an RIS file in Excel

Export your references from a research database or reference manager such as Zotero or EndNote. Choose RIS and include abstracts and keywords if you need them for screening. Drop the UTF-8 file here, check the preview and download the CSV. In Excel or Google Sheets, import it as a comma-separated file. Set identifier and date columns to text to preserve leading zeros and original dates.

Each reference becomes one row, including duplicates. The converter runs locally and does not look up missing metadata. The file limit is 10 MiB and the table limit is one million cells.

## What do the column headings mean?

The CSV keeps the original two-character RIS tags as headers. A record starts with `TY` (type) and ends with `ER`, which marks the boundary and has no column. Common fields include `TI` for title, `AU` for author, `PY` for publication date, `DO` for DOI, `AB` for abstract and `KW` for keywords.

For example, two `AU` lines containing **Lee, Kim** and **Costa, Ana** become **Lee, Kim | Costa, Ana** in one cell. Wrapped lines are joined with spaces. Missing fields stay empty. Alternate tags such as `TI` and `T1` remain separate columns, even when the preview shows both as titles. A leading apostrophe protects text that spreadsheet software might read as a formula.

## Preparing a literature review

Sort the spreadsheet by year or add columns for inclusion decisions and notes. Keep the RIS file as your original reference library. For BibTeX or formatted citations, use the [Bibliography Converter](/tools/bibliography-converter/). To review repeated DOIs before screening, try the [CSV Duplicate Remover](/tools/csv-duplicate-remover/).
