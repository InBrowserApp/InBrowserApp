## How to convert Google Earth coordinates to CSV

Open a KML or KMZ file and check the first rows. Each coordinate gets its own row. If the file contains several types, choose Point to export only pins, or Path to list the vertices along a route. Download the CSV and open it in Excel or another spreadsheet. For a visual check, use the [KML and KMZ viewer](../kml-viewer/).

KML lists longitude first. For example, `-122.4,37.8,12` becomes latitude `37.8`, longitude `-122.4` and altitude `12` metres. Missing altitude stays blank. The value is copied as recorded, without adjusting for terrain or altitude mode.

## Why does a placemark appear more than once?

A path with ten vertices produces ten rows. The CSV keeps the name and folder path with each coordinate. The `placemark`, `part` and `vertex` columns start at 1 so you can restore the original order even when names repeat. A polygon uses ring 0 for the outside and rings 1, 2 and so on for holes. The closing coordinate is kept if present. Track times are paired with coordinates by position.

The UTF-8 CSV uses commas and stable English column names. Text that could start a spreadsheet formula gets a leading apostrophe. Negative coordinates stay numeric. To plot the rows again, open the CSV in the [coordinate map](../csv-excel-coordinate-map/).

## Which data is included?

Conversion runs in your browser. For KMZ, the converter reads the main KML document, preferring `doc.kml` at the archive root. It does not follow network links. Styles, images, descriptions and custom attributes are omitted. To retain geometry as map features, try [KML to GeoJSON](../kml-geojson-converter/).

The main KML document can be up to 8 MiB with up to 100,000 coordinates. Repeated names, folder paths and times are limited to 8 million characters in total. For larger maps, export individual folders from Google Earth.
