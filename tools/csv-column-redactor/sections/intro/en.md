## How to redact columns in a CSV file

Open a UTF-8 file or paste cells from a spreadsheet. The first row must contain unique column names. Check that the separator produces the columns you expect before choosing what to hide. Processing stays in this browser tab.

- **Keep** preserves the column and its values.
- **Remove** drops the whole column, including its header.
- **Mask** replaces each nonempty value with `***`. Empty fields stay empty.
- **Replace with IDs** gives each distinct nonempty value a sequential ID within its column. Matching is exact, including case and spaces.

## Share a sample without customer names

Suppose the first column lists `Mina`, `Leo` and `Mina` on three orders. Replace that column with IDs to get `ID-1-1`, `ID-1-2` and `ID-1-1`. Remove the email column and keep the order numbers. The recipient can group the first and third orders without seeing the customer’s name.

The IDs are assigned in order of first appearance separately for each column. They may change when you reorder rows. Do not use them to match customers across different exports.

## Check the result before sharing

Replacing identifiers is pseudonymization. Unusual dates, locations, free text or repeated patterns can still reveal identities. This tool does not detect personal data automatically. Check the headers, every retained column and the full exported file. Use the [text redactor](../text-redactor/) for sensitive phrases inside notes.

Copy the result as tab-separated text for a spreadsheet or download a UTF-8 CSV file. Potential formulas receive a leading apostrophe on export. Completely blank source lines are skipped. For corrections to individual cells, use the [CSV editor](../csv-editor/).
