## How to open an MBTiles file

Choose or drop a `.mbtiles` file. The viewer opens the SQLite archive in your browser and starts near its saved center or fits the map to the tile coverage. Pan and zoom to explore the tiles, or use **Fit to coverage** to return to the dataset. Try the example to see vector layers before opening your own file.

## Raster imagery and vector tiles

Raster archives contain ready-to-display images, such as PNG, JPEG, WebP, or AVIF tiles. Vector archives contain Mapbox Vector Tiles (MVT, often marked PBF). The viewer applies a simple preview style, so colors and labels can differ from the original map. Toggle vector layers to isolate features and select a shape to read its attributes.

## Check zoom levels and coverage

The archive details show the tile format, available zoom levels, and geographic bounds. A blank area can mean the archive has no tiles there. Refit to the coverage and zoom within the available range to find the populated area. Coverage and zoom are reported for the archive as a whole, and individual areas can have fewer zoom levels.

## Open a map without uploading it

Your MBTiles file stays in your browser. The viewer reads the SQLite database in a background worker, so very large files can be limited by the browser’s available memory. The preview uses the tiles in your archive without fetching an external basemap.
