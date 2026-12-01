## How to map CSV and Excel coordinates

Open a CSV, XLSX, or XLS file. Put the column names on the first populated row, with latitude and longitude in separate columns. Select the worksheet if your workbook has more than one. The tool recognizes headings such as `latitude` and `longitude`. Choose the columns yourself if you use different headings. Select a label column to show a name beside the point when you inspect it. If a CSV doesn’t open, save it as CSV UTF-8 in your spreadsheet app and try again.

## Which coordinates can I plot?

Use WGS 84 latitude and longitude in decimal degrees, such as latitude `40.7128` and longitude `-74.0060` for New York. Latitude runs from −90 to 90 and longitude from −180 to 180. If your table uses X and Y, assign X to longitude and Y to latitude. Rows with missing or invalid coordinates are counted under Rows skipped. This tool reads existing coordinates, so address columns and projected eastings and northings need to be converted first.

## What is saved in the GeoJSON file?

Download the visible point data as a GeoJSON FeatureCollection. Coordinates are stored in longitude, latitude order and each exported point carries the values from its source row as properties. You can open the result in a GIS or another GeoJSON viewer. The map and file processing run in your browser.
