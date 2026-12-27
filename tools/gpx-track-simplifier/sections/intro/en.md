## How to reduce a GPX file to 500 track points

If your GPS device accepts 500 track points and your file contains 5,000, enter 500 as the limit. The count covers all tracks in the file together. Routes and waypoints are separate and do not count toward this limit.

Switch between the original and simplified tracks on the map. Check sharp bends, switchbacks and junctions before downloading. If the line cuts across a bend, raise the limit or [split the track](../gpx-track-merge-split/) into smaller files. The distance shown follows the horizontal path between coordinates and excludes gaps between segments.

## Which points are kept?

The tool removes points that add little to the shape of the track before removing more prominent bends. It keeps the first and last point of each segment. A closed loop needs extra points to show the path away from the start and back. The minimum depends on your file.

Retained points keep their original coordinates, elevation, timestamps and extension data. Removing a point also removes any heart rate, cadence or other samples stored on it. Keep the original for training analysis. Device summaries may still describe the full recording.

## Does simplification hide my location?

No. Routes, waypoints and metadata stay in the file, and the track can still reveal your home. Use the [GPX track trimmer](../gpx-track-trimmer/) to remove the start or end before sharing. Review the exported file in the [GPX viewer](../gpx-viewer/).
