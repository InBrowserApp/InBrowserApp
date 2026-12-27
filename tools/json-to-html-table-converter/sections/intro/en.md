## Turn a JSON array into an HTML table

Paste an array of objects or open a UTF-8 JSON file. Each object becomes a row, and each field becomes a column heading. If an API response wraps the list in a field such as `data`, use the [JSON formatter](../json-formatter/) to find and copy just the array.

For example, `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` gives you two rows and three columns. Maya’s score stays `0`. Leo’s missing score leaves a blank cell. An explicit `null` appears as text. Long numeric IDs keep all their digits.

## How nested fields become columns

With expansion on, `{"contact":{"city":"Oslo"}}` creates a column named `contact.city`. A literal dot in a field name gets a backslash so the two paths stay distinct. Turn expansion off to keep each nested object as compact JSON. Arrays always stay in one cell.

## Copy the table or download a page

Check the preview, then copy the `<table>` fragment into the HTML source of a report or blog post. Column headings use `<th scope="col">` so screen readers can associate them with data cells. The converter writes `A&B` as `A&amp;B`, treats tags as text and turns line breaks into `<br>`. Your site’s CSS controls the appearance.

Download the standalone HTML file to open it directly in a browser. For a README, use [JSON to Markdown Table](../json-to-markdown-table-converter/). For spreadsheet cells, use [CSV to HTML Table](../csv-to-html-table-converter/).

Conversion runs locally. The limits are 64 KiB of UTF-8 input, 50 columns and 2,000 data cells including blanks.
