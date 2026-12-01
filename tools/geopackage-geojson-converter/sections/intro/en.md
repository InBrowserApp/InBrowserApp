## Convert GeoPackage to GeoJSON

Open a `.gpkg` file and choose a vector layer or attribute table. The tool previews spatial features on a map and prepares the selected data as a GeoJSON FeatureCollection. It transforms supported layer coordinates to WGS 84 longitude and latitude. Attribute tables export as features with null geometry.

## Convert GeoJSON to GeoPackage

Open a WGS 84 `.geojson` or `.json` file. You can use a FeatureCollection, one Feature, or a standalone geometry. The tool creates a GeoPackage with one vector layer, ready to open in desktop GIS software. The file includes geometry, properties, and a WGS 84 coordinate system definition.

## How coordinates and properties are stored

The conversion retains elevation where the geometry has a Z coordinate. GeoJSON export represents coordinates with longitude, latitude, and optional elevation. GeoJSON objects and arrays in properties are stored as JSON text in the GeoPackage. If a GeoPackage field contains binary data, the GeoJSON stores it as Base64 text. Conflicting or reserved property names are adjusted to fit GeoPackage columns. Original GeoJSON feature IDs are kept in a separate column. The preview may show a sample of a large layer. The download includes the full selected layer.

## Convert files without uploading them

Both directions run in your browser. Try the example to explore a GeoPackage with more than one layer, or open your own file and download the result.
