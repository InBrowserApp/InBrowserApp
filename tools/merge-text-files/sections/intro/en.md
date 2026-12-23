## How to combine text files in order

Choose two or more files or drop them together. Add more files as needed, then move individual files up or down. Sort by name to put `part2.txt` before `part10.txt`. Review the preview and download one UTF-8 file. Your originals stay unchanged.

## Which separator should I use?

- **New line** starts the next file on a new line. If the previous text already ends in a line break, no extra break is added. This works well for daily logs or lists.
- **Blank line** leaves at least one empty line between sections. Use it for notes or Markdown chapters.
- **No separator** joins the text directly. For example, files containing `sun` and `rise` become `sunrise`.

Turn on filename headings to identify the source of each section. Existing line breaks are kept. Any new breaks use LF. With headings enabled, each heading starts on its own line even without a separator.

## Text encoding and file limits

Add up to 100 files totaling 20 MiB. Use UTF-8 or UTF-16 with a byte-order mark (BOM). The merger removes the initial BOM from each file and writes UTF-8 without a BOM. For older encodings, use the [text encoding converter](/tools/text-encoding-converter/) first.

This tool combines plain text. To keep just one header when appending tables, use [Merge CSV Files](/tools/merge-csv-files/). To restore numbered binary parts, use the [file splitter and joiner](/tools/file-splitter-joiner/).
