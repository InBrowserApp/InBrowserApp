## Find an XYZ tile from latitude and longitude

Enter decimal coordinates in latitude, longitude order and choose a zoom level. To check an offline cache entry, switch to the XYZ tile tab and paste a path such as `18/232798/103246.png`. The calculator uses Web Mercator and never requests map images.

For example, `35.6590699, 139.7006793` in Tokyo at zoom 18 falls in `18/232798/103246`. The TMS path for the same area is `18/232798/158897`. Use the [MBTiles viewer](/tools/mbtiles-viewer/) or [PMTiles viewer](/tools/pmtiles-viewer/) to inspect an archive.

## Why do XYZ and TMS rows differ?

At zoom `z` the world has `2^z` columns and as many rows. Columns increase eastward. XYZ rows start at the north edge and increase southward. The global Web Mercator TMS grid counts from the south, so `TMS y = 2^z − 1 − XYZ y`.

A quadkey encodes the path through four quadrants per level. Its length equals the zoom. Keep leading zeros. At zoom zero the only tile is `0/0/0` and the quadkey is empty.

## How to read the bounds

The center is the midpoint in projected space converted to latitude and longitude. The bounding box lists WGS84 degrees in west, south, east, north order. For projected meters, use the [coordinate transformer](/tools/epsg-coordinate-transformer/).

On an internal edge, the tile to the east or south wins. Longitude −180° uses the first column and +180° the last. Latitudes beyond about ±85.051129° are clipped to the Web Mercator square. See the [OpenStreetMap tile formulas](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).
