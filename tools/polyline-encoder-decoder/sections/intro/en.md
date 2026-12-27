## How to decode a route

Choose **Decode** and paste the raw encoded polyline from a routing response. Copy the resulting coordinates or check the shape on the offline map. Each row starts with latitude, then longitude. GeoJSON uses the opposite order. If you already have a GeoJSON route, open it in the [GeoJSON Viewer](../geojson-viewer/).

For example, the [Google Maps example](https://developers.google.com/maps/documentation/utilities/polylinealgorithm) at five decimal places decodes to three points:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

To go the other way, choose **Encode** and enter one pair per line. Separate the values with a comma, or use a semicolon with decimal commas as in `38,5; -120,2`. Blank lines are skipped. The order of the points matters.

## Which precision should I choose?

Use **5** for the standard Google encoded polyline format and **6** for `polyline6` from services such as OSRM. The string does not store this setting. The wrong precision may produce valid coordinates ten times too small or too large. Check a known point before using the result.

Encoding rounds the coordinates to the selected precision and stores changes from one point to the next. Decoding cannot recover digits lost during rounding. The map connects the points without looking up roads or sending coordinates to a map server.

## Why does a polyline fail to decode?

A backslash in a JSON string appears as `\\`. Parse the JSON first and paste the actual value with a single backslash for each escaped pair. Do not include quotation marks or a URL-encoded value. This tool handles two-dimensional Google-style polylines, not HERE Flexible Polyline.

For a GPX track, add latitude and longitude headers and use the [CSV to GPX Converter](../csv-to-gpx-converter/).
