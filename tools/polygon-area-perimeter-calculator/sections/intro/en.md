## Calculate area and perimeter from coordinates

Open a GeoJSON file, paste GeoJSON, or enter one latitude and longitude pair per line in decimal degrees. In a text list, put latitude first, for example `51.503, -0.127`. GeoJSON follows longitude, latitude order. Select **Calculate** to see both measurements. A coordinate list closes automatically from the last point to the first.

## How holes and multiple polygons are measured

Edges follow the shortest geodesic paths on the WGS 84 ellipsoid. Elevation values are ignored. Use rings that do not cross themselves and keep any holes inside the outer boundary. A polygon’s area is the smaller surface enclosed by the outer ring, with the areas of any holes subtracted. Perimeter includes the outer boundary and the edges of holes. For multiple polygons, the tool sums their measurements. Overlapping regions count for each polygon that contains them.

## Preview the polygon and choose units

The map connects the supplied vertices for an approximate preview, including outlines that cross the antimeridian. The measurements use the source coordinates. Choose square metres, square kilometres, hectares, or acres for area, and metres, kilometres, feet, or miles for perimeter. Files and coordinates stay in your browser.
