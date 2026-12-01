## How to open a PMTiles file

Choose or drop a local `.pmtiles` file to open its map. The viewer starts near the center stored in the archive, or fits the map to its boundaries. Pan and zoom to explore the tiles. Use **Fit to coverage** to return to the area in the file, or try the example to see which layers and attributes you can inspect.

## What you can see in the preview

PMTiles v3 stores a map’s tiles in a single file. You can view PNG, JPEG, WebP, and AVIF raster tiles, or inspect Mapbox Vector Tiles (MVT) and MapLibre Vector Tiles (MLT). The viewer uses a basic style for vector data. Toggle layers to focus on a particular set of features and select a feature to see its attributes.

## Inspect an archive before publishing it

Look at the stored bounds, tile format, and zoom range to confirm you have the intended area and levels of detail. The zoom range describes the archive as a whole. Some areas can be blank or contain fewer levels when their tiles were excluded during export. The archive can contain uncompressed or gzip-compressed data.

## Read tiles on demand

The viewer reads the PMTiles index and pulls the tiles it needs from the selected file as you move around. It does not need to read the entire archive into memory first. Your file stays in your browser, and the preview uses its tiles without requesting a separate basemap.
