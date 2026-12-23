## How to convert CSV to XML

Paste a spreadsheet range or open a UTF-8 CSV or TSV file. Check the detected separator against the preview. Keep the header option on if the first row contains column names. Otherwise, the first row becomes data and the columns are called `column1`, `column2` and so on.

The root element wraps the document. Each data row becomes a child element. For a product catalog, change `rows` to `catalog` and `row` to `product`. With the header `sku,title`, the record `001,"Tea & coffee, 2 kg"` produces this XML.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## What happens to unusual column names?

Unique headers such as `sku` become element names. If any header is empty, repeated or outside the supported naming rules, every value uses a field element, for example `<field name="Unit price">12.50</field>`. This preserves spelling and column order. Rename headers in the [CSV Editor](/tools/csv-editor/) if your importer requires specific tags.

## Preparing an import

Values stay as text. Empty cells produce empty elements. Quote fields containing the separator or line breaks and double any quotes inside them. Blank lines are skipped. Every record needs the same number of fields.

Conversion runs locally. Input is limited to 256 KiB, 100 columns and 50,000 cells. XML output is limited to 2 MiB. For a required schema, check the result with the [XML Schema Validator](/tools/xml-schema-validator/). To extract rows from an existing document, use [XML to CSV](/tools/xml-to-csv-converter/).
