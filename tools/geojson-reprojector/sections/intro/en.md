## How to reproject GeoJSON files

Open one or more .geojson or .json files. Leave Source CRS blank to use the coordinate reference system declared in each file. Files without a CRS declaration default to WGS 84. If you already know the source CRS, enter it to override the batch. Enter a target CRS, choose Reproject files, and download a result or the ZIP.

## Which coordinate systems can I use?

Choose a common EPSG code such as EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator), or a WGS 84 UTM zone. You can also enter a supported PROJ string or WKT definition. The tool transforms the first two coordinate values and preserves any elevation or measure values in the file. Geographic coordinates use longitude first, then latitude. Projected coordinates use easting first, then northing.

## When to choose WGS 84 output

Use EPSG:4326 for RFC 7946 GeoJSON with longitude and latitude coordinates. Other targets add a CRS declaration to the GeoJSON for compatible GIS software. Your files, coordinate transformations and ZIP all stay in your browser.
