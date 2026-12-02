## Convert an MBTiles archive to PMTiles v3

Open a `.mbtiles` file and download the resulting `.pmtiles` archive. Review the tile format, number of tiles, zoom range, and output size before downloading. Try the included harbor map to see how the conversion works. The archive is processed on your device.

## Keep your existing map tiles

The converter changes how the tiles are packaged while keeping their map content and coverage. It supports MVT vector tiles and PNG, JPEG, WebP, or AVIF raster tiles. It carries over attribution, vector layer information, and other map metadata. Use an archive with a single tile format, up to 128 MiB and 100,000 tiles, with zoom levels from 0 to 26.

## Use the PMTiles file on the web

PMTiles stores the map's tile index and data in one file. Map tools such as MapLibre can request only the bytes for the tiles in view from a host that supports HTTP range requests. Open the output in the PMTiles Viewer to inspect the archive before publishing it.
