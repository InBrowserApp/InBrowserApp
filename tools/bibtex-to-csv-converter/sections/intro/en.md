## Open a BibTeX file in Excel or Google Sheets

Export your library as a UTF-8 `.bib` file from Zotero or JabRef, or use the bibliography from a LaTeX project. Drop the file here, check the preview and download the CSV. Import it with a comma as the separator. Set identifier columns to text to preserve leading zeros.

Each entry becomes one row in the original order. Repeated citation keys stay in separate rows. The converter runs in your browser and accepts files up to 10 MiB and tables up to one million cells.

## What happens to the BibTeX fields?

For an entry beginning with `@article{parks2024,`, the first two columns are `citation_key` with the value `parks2024` and `entry_type` with the value `article`. Field names become lowercase column headers. A field such as `author = {Lee, Kim and Costa, Ana}` becomes a single cell containing **Lee, Kim and Costa, Ana**. Missing fields stay blank.

Outer braces or quotes are removed from simple values. Inner braces, LaTeX commands, macro names and expressions joined with `#` are kept as text. The converter skips comments, `@string` definitions and `@preamble` blocks. It does not expand macros or inherit fields from other entries. A leading apostrophe protects text that a spreadsheet might treat as a formula.

## Screen references for a literature review

Filter by year or keywords, add a column for screening decisions and use the [CSV Duplicate Remover](../csv-duplicate-remover/) to check repeated DOIs. Review notes and attachment paths before sharing. Keep the original bibliography for citations.

For RIS exports, use the [RIS to CSV Converter](../ris-to-csv-converter/). To create a formatted reference list, use the [Bibliography Converter](../bibliography-converter/).
