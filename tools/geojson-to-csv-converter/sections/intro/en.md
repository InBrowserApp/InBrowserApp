## Export a GeoJSON attribute table to CSV

Open a `.geojson` or `.json` file, or paste a GeoJSON Feature or FeatureCollection. Check the table preview and download a UTF-8 CSV with one row per feature. The converter uses the keys inside `properties` as columns. Geometry and top-level feature IDs stay out of the table unless the same information is included in `properties`.

## Keep columns and values from every feature

The converter includes a column even when it appears in only some features. Missing and null values become empty cells. Arrays and objects are stored as JSON text in a single cell. Strings with commas, quotation marks, or line breaks are quoted so the CSV can be opened as a table. Large numeric identifiers keep their digits in the CSV.

## Open the CSV in a spreadsheet or GIS

Use the CSV in Excel, LibreOffice, QGIS, or a data-processing script. In a spreadsheet, import identifier columns as text if you need to keep every digit. The table preview shows the first rows for a quick check. The file includes all rows and is generated in your browser.

When a property name or text value looks like a spreadsheet formula, the download prefixes it with an apostrophe by default. Clear **Escape spreadsheet formulas** to export the original text.
