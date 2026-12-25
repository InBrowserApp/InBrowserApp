## How to convert spreadsheet coordinates to GPX

Open a UTF-8 CSV or TSV file, or copy cells from Excel or Google Sheets and paste them here. Check the separator, the header option and the selected columns. Each nonblank record becomes one point in the same order. The preview shows up to five points. Download the complete GPX 1.1 file to import it into a compatible GPS device or mapping app.

For example, use the header `name,lat,lon,ele` followed by `Start,48.8583,2.2945,35`. This creates a point named Start at 48.8583° north and 2.2945° east, with an elevation of 35 meters.

## Waypoints, route or track?

- **Waypoints** are independent places such as campsites or survey markers.
- A **route** gives a navigation app an ordered list of stops. The app decides how to travel between them.
- A **track** stores one segment of successive positions. Use it for a recorded path. The converter adds no roads or intermediate points.

## Which coordinate format works?

Use WGS 84 decimal degrees. South and west are negative. With decimal commas, separate columns with tabs or semicolons. The optional timestamp column accepts values such as `2026-05-01T09:30:00Z` where Z means UTC. Include an offset if you know the local time zone. Empty elevation, name and time cells are omitted.

Check the first reported error before exporting. A header counts as row 1. To inspect the saved file, open it in the [GPX viewer](/tools/gpx-viewer/). To recover a table from an existing recording, use [GPX to CSV](/tools/gpx-to-csv-converter/).
