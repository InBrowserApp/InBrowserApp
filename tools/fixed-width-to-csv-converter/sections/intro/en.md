## Split a fixed-width report into columns

A fixed-width file stores each field at a known position. A name can contain spaces and a missing value can occupy a whole column of padding. Use the field widths from the record layout to split each line without guessing where values end.

Paste the records or open a UTF-8 file. Enter widths in characters, counting the padding. With `4,12,*` the first field takes characters 1 through 4, the second takes 5 through 16 and the last takes everything from position 17 onward.

## Example with a comma inside a name

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

After trimming spaces around the fields, the CSV looks like this.

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

The converter quotes fields containing commas and doubles embedded double quotes. Turn trimming off to retain padding. Empty lines are skipped. Short rows keep the available text and leave missing fields empty. If a record is too long, adjust the widths or add a final wildcard column before exporting.

## Check the file layout

Widths count Unicode code points. A wide character can occupy two screen positions, and a combined accent may use an extra code point. Byte-based layouts can give different boundaries. For a legacy encoding, first use the [text encoding converter](/tools/text-encoding-converter/). For tab-separated data, use the [CSV delimiter converter](/tools/csv-delimiter-converter/).

Conversion runs locally. Spreadsheet programs can drop leading zeros or evaluate formulas. Import identifiers and untrusted fields as text. Use the [CSV editor](/tools/csv-editor/) to inspect the converted records.
