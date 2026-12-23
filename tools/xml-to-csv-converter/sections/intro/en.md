## Convert XML records to spreadsheet rows

Paste XML or open a UTF-8 file. The converter suggests a repeating element. Check its path and match count, then choose a comma, semicolon or tab and download the result. Processing stays in your browser.

For example, with two `<item>` elements inside `<catalog>`, select `/catalog/item` to get two rows. An entry such as `<item id="007"><name>Tea</name></item>` produces `item/@id` and `item/name` with the values `007` and `Tea`. Import the ID column as text in your spreadsheet to keep leading zeros.

## How are nested XML fields handled?

- Element names form paths separated by `/`. Attributes start with `@`. Namespace prefixes stay in the names. Namespace declarations are omitted.
- Repeated fields use separate columns such as `item/tag` and `item/tag[2]`. Missing values and empty fields appear as blank cells. Columns follow the order in which fields first appear.
- Choosing a deeper row element excludes its ancestors and siblings. For example, choosing `/catalog/item/tag` gives one row per tag, without the item ID.

## What should I check before opening the CSV?

Fields containing separators, quotes or line breaks are quoted automatically. For values that could run as spreadsheet formulas, the converter offers an apostrophe prefix, enabled by default. Keep it on for unfamiliar data.

CSV works best for regular records. It cannot preserve the order of text mixed with child elements or distinguish missing values from empty ones. For hierarchical data, try the [XML to JSON Converter](/tools/xml-to-json-converter/). To edit the resulting table, open the [CSV Editor](/tools/csv-editor/).
