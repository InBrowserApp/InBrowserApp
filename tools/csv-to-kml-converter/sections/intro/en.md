## Turn spreadsheet rows into Google Earth placemarks

Open a UTF-8 CSV or TSV file, or paste cells from Excel or Google Sheets. Check the separator, column headings and selected fields. Each nonblank data row becomes one placemark. Only the selected columns are exported. Processing stays in your browser.

Use WGS 84 decimal degrees. South and west are negative. Without headers, put latitude first and longitude second. For decimal commas use tabs or semicolons between columns. For example, a row of `48.8583,2.2945` becomes `2.2945,48.8583` in KML because longitude comes first in the file.

## Names, descriptions and paths

Select a name column to label each point and a description column for plain text in its information balloon. Elevation is optional and uses meters above sea level. A blank elevation places the point on the ground.

Choose the path option to connect at least two points in row order. The line follows the ground and ignores point elevations. It does not follow roads. Fix the first reported error before downloading. The preview shows up to five points, while the downloaded file includes all points.

Open the saved file in Google Earth or the [KML viewer](../kml-viewer/). For the reverse conversion use [KML to CSV](../kml-to-csv-converter/). For a GPS device, try [CSV to GPX](../csv-to-gpx-converter/).
