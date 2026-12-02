## Crop a GeoTIFF by geographic bounds

Open a GeoTIFF (`.tif` or `.tiff`) and drag a rectangle on the raster preview. If you know the area you need, enter the west, south, east, and north coordinates instead. Check the output bounds and pixel dimensions, then download the cropped GeoTIFF. Use the example to practice with a small elevation raster.

## Enter coordinates in the raster's system

Use the coordinate reference system shown above the bounds. In a geographic system such as EPSG:4326, X is longitude and Y is latitude, in degrees. For a projected raster in UTM, X and Y are easting and northing in metres. The tool clips the request to the raster and includes whole pixels that overlap the rectangle. The displayed output bounds show where those pixels actually end.

## Keep the original raster data

The cropped file keeps the source coordinate system, pixel resolution, bands, and NoData. It uses lossless compression and is ready to open in QGIS or another GIS. The tool works with north-up GeoTIFFs that have an embedded coordinate system. It processes files in your browser.
