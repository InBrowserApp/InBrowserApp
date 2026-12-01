## How to edit GeoJSON on the map

Open a GeoJSON or JSON file and select a feature. To move a vertex, drag its handle on the map or enter a longitude and latitude. Select a part or ring to edit a multi-part geometry or a polygon hole. Insert a vertex between neighboring vertices, or remove a vertex when the shape has enough vertices to stay valid. Undo and redo are available for completed edits.

## How to draw a point, line, or polygon

Start with an empty map or add a new feature to the current file. Choose the shape and click the map to place its vertices. A line needs at least two vertices and a polygon needs at least three. Finish drawing to save the shape. The polygon ring closes automatically.

## What the GeoJSON export keeps

Download GeoJSON to save a FeatureCollection. Existing feature IDs and properties stay with their geometries, and moving a vertex keeps any extra coordinate values such as elevation. Coordinates use WGS 84 longitude and latitude in that order. Open the result in a GIS or mapping app. The file, map and editing stay in your browser.
