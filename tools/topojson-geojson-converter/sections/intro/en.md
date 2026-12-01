## Convert TopoJSON to GeoJSON

Open a `.topojson` or `.json` file. Export all named objects as one GeoJSON FeatureCollection, or choose one object to download it separately. The converter expands shared arcs into feature coordinates and applies the transform stored in the TopoJSON.

## Convert GeoJSON to TopoJSON

Open a GeoJSON FeatureCollection, Feature, or standalone geometry. The converter builds a TopoJSON topology with one named object and reuses arcs along shared boundaries. Coordinate precision follows the source, and feature properties and IDs travel with the geometry. Paths with additional coordinate values, such as elevation, share arcs when their full paths match.

## When to use each format

TopoJSON groups connected shapes around shared arcs, which is useful for maps with adjacent regions and borders. GeoJSON gives each feature its own coordinates and can be used in geographic editors, GIS tools, and web maps. Try the example to see adjacent districts and a separate stations object.

## Preview and download your result

The map previews features with geographic coordinates. The download contains the full selection, including rows beyond the map preview. Conversion uses the coordinates from your file and runs locally in your browser.
