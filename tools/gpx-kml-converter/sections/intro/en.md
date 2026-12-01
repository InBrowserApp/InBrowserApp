## Convert GPX to KML for Google Earth

Open a GPX file from a GPS device or route planner, or paste its XML. The converter turns waypoints into point placemarks and routes into lines. Track segments stay separate, so breaks in a recording remain visible. A segment with a timestamp at every point becomes a time-aware Google Earth track if all points have elevation or if none do. Other segments use regular KML lines or points.

## Convert KML to GPX for a GPS app

Open a KML file from Google Earth or another map app. Point placemarks become GPX waypoints. Lines and Google Earth tracks become GPX tracks, and route markings written by this converter allow its own KML exports to return as routes. Download the GPX file and open it in your route planner or GPS app. For a KMZ archive, extract the KML file before uploading it.

## What is preserved during conversion?

Names, coordinates, available absolute elevation, and supported timestamps are carried over. KML elevations are carried over when the altitude mode is absolute. Default, clamped, and relative altitude modes omit elevation in the GPX output. KML polygons, overlays, and map styles are outside the point and path conversion. GPX device extensions and file-level metadata are omitted. Both directions run locally in your browser.
