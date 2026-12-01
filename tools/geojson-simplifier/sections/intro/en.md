## How to simplify a GeoJSON file

Open a GeoJSON file in WGS 84 longitude and latitude coordinates. Set the percentage of vertices to keep and apply it. Switch between Original and Simplified on the map, compare the reported vertex counts and file sizes, and download the resulting GeoJSON. Simplifying lines and polygon boundaries can make a file easier to load in a web map.

## What the percentage means

The percentage applies to removable vertices. For example, 35% asks the tool to keep roughly 35% of the vertices it can remove. Line ends and junctions that have to stay can make the total percentage higher. Aligned shared boundaries are simplified together. The process aims to keep each polygon feature, although small holes and parts of multi-part features can lose detail.

## What the simplified GeoJSON keeps

The tool keeps feature IDs, properties, and point coordinates. Simplified lines and polygons use longitude and latitude, so choose your original file if you need elevation on those shapes. Compare the result at the scale you intend to display before using a low percentage. The original file, map preview, and conversion all stay in your browser.
