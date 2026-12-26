## How to find gaps in a column of numbers

Copy a column from Excel or a list of invoice numbers without its heading. You can paste up to 100,000 entries in any order. Use nonnegative integers of up to 30 digits each, without prefixes or thousands separators. A comma separates two entries, so enter one thousand as `1000`.

The check assumes each number should increase by one. By default it covers the smallest through the largest number in your list, including both ends. Set **Start** and **End** if you also expect numbers before or after those entries. Leave either field empty to infer that end.

## Example with repeated invoice numbers

For `0012, 0010, 0012, 0015`, the missing numbers are `0011`, `0013` and `0014`. The second copy of `0012` is ignored. If the series should begin at `0009`, enter that as the start to find one more missing number. Leading zeros are preserved when the list uses a consistent width and includes a padded value.

Copy individual numbers into a spreadsheet column or group consecutive values into ranges such as `0013–0014`. Above 50,000 missing numbers the tool automatically uses ranges. Format the destination column as text before pasting to keep leading zeros and long IDs intact.

## When does a gap indicate a missing record?

A gap can also mean a number was reserved or an invoice was voided. Check the original records before drawing conclusions. If the expected IDs include letters or intentional skips, use the [List Comparer](../list-comparer/) with the full reference list. For a sequence with a fixed step other than one, use the [Sequence Calculator](../sequence-calculator/).
