## How to convert Google Maps Timeline to GPX

On Android, go to Settings → Location → Location services → Timeline and choose **Export Timeline data**.

On iPhone, tap your profile picture in Google Maps, open Settings and look under **Location & Privacy** or **Personal content**. Tap **Export Timeline data** and save to Files.

Menu names vary by version. Open the resulting `Timeline.json` or `location-history.json` file here. The converter reads it locally without requesting a map.

Leave the dates blank for the whole file, or choose a start or end date and apply the range. Both dates are inclusive and use UTC. Check the time range, then download the GPX 1.1 track. You can inspect it in the [GPX viewer](/tools/gpx-viewer/) or [convert it to CSV](/tools/gpx-to-csv-converter/) for a spreadsheet.

## Which positions and times are included?

The converter reads `timelinePath` samples from `semanticSegments` or a top-level list of entries. Some exports store a point such as `35.68°, 139.76°` with its own time. Others use `geo:35.68,139.76` and a minute offset from the start of that segment.

For example, a segment starting at `2024-03-01T00:55:00+01:00` starts at 23:55 UTC on February 29. A point ten minutes later falls on March 1 at 00:05 UTC. A filter for March 1 includes only the later point.

## Why are there gaps in my track?

Each path stays separate. An invalid or filtered point also starts a break. Visits, activity summaries and legacy Takeout `Records.json` data are excluded. The converter does not guess missing positions or reconstruct roads between samples.

The downloaded file can reveal your home or workplace. Use the [GPX track trimmer](/tools/gpx-track-trimmer/) to remove sensitive endpoints before sharing.
