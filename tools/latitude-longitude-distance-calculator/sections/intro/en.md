## How far apart are two GPS coordinates?

Paste each pair in **latitude, longitude** order, using decimal degrees. North and east are positive. Use a minus sign for south or west. For example, London is near `51.5074, -0.1278`. When using decimal commas, separate the two values with a semicolon, as in `51,5074; -0,1278`. For degrees, minutes and seconds, use the [coordinate converter](/tools/dms-coordinate-converter/) first.

## Distance on the WGS 84 ellipsoid

The calculation follows a shortest path along the WGS 84 ellipsoid, a model of Earth that is slightly flattened at the poles. A haversine calculation uses a sphere, so its result can differ. The distance excludes altitude, terrain and road detours. Coordinates stay in your browser.

From `0, 0` to `0, 1` along the equator, the distance is about **111.319 km**. The initial bearing is **90°** and the midpoint is `0, 0.5`. One international mile is 1,609.344 meters and one nautical mile is 1,852 meters.

## Bearing and geographic midpoint

The initial bearing is measured clockwise from true north at the starting point. It can change along the path. Swap the points to find the return bearing. At a pole, the bearing uses the longitude you entered as a reference.

The midpoint is halfway along the surface path. For example, from `0, 179` to `0, -179` the midpoint is on the 180° meridian. Averaging the longitudes would put it on the opposite side of Earth. For some pairs of points, including antipodes, several shortest paths are possible.
