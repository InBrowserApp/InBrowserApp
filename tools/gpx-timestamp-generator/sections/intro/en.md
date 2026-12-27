## How to add timestamps to a GPX track

A track drawn in a map editor may have positions but no times. To preview a trip in a playback app, open the GPX file, set the start in UTC and enter an average speed or total duration. Check the estimated finish and download the new file. The timestamps are a simulation and cannot recover a recorded journey.

For example, a 6 km track at 12 km/h takes 30 minutes. Starting at 09:00 UTC puts a point 2 km into the track at 09:10 and the finish at 09:30. Entering 30 minutes gives the same times.

## How are times distributed?

Each point gets a share of the elapsed time proportional to the distance traveled so far. Distance follows the great-circle arc between consecutive points, ignoring elevation. Closely spaced points receive smaller time gaps. Duplicate positions can share a timestamp, and times are rounded to milliseconds.

Tracks and segments run in file order. A new segment starts when the previous one ends, with no distance added across the break. The estimate includes no stops or changes of speed.

## What changes in the file?

The download adds or replaces the time on each track point (`trkpt`). It keeps elevations, extensions, routes and waypoints. The original stays on your device. The copy still contains location data. To remove private sections, use the [GPX track trimmer](../gpx-track-trimmer/).

If the track already has accurate intervals but the clock was wrong, use the [GPX time shifter](../gpx-time-shifter/) to preserve those intervals.
