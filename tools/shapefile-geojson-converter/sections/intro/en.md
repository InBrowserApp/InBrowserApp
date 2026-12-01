## Convert a Shapefile to GeoJSON

Open a Shapefile ZIP or select the matching files together. The `.shp` stores geometry and the `.dbf` stores attributes. Include a `.prj` so the converter can reproject coordinates to WGS 84, and include a `.cpg` if your dataset supplies one for attribute text encoding. Without a projection file, coordinates within longitude and latitude ranges are treated as WGS 84. Choose a layer if the input contains several, preview it, then download its GeoJSON.

## Convert GeoJSON to a Shapefile ZIP

Open GeoJSON with WGS 84 coordinates in longitude, latitude order. Download the ZIP and extract the component files together before opening the `.shp` in a GIS. Each layer has geometry, an index, a DBF attribute table, a WGS 84 projection file, and a UTF-8 encoding file. Points, lines, and polygons are written to separate layers when the input contains mixed geometry types. GeoJSON features without geometry are skipped.

## What changes during conversion?

Shapefile layers use one type of geometry each, and DBF limits field names to 10 bytes. Long names may be shortened and complex GeoJSON attribute values may change representation or be omitted. The Shapefile export uses two-dimensional geometry. Keep your source file if you need the original field names, nested values, or elevation. All conversion takes place in your browser.
