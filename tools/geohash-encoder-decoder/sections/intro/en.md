## Convert coordinates to a Geohash

Enter latitude first and longitude second, in decimal degrees. For example, `42.6, -5.6` gives `ezs42` at five characters. If your region uses decimal commas, enter `42,6; -5,6`. For coordinates written in degrees, minutes and seconds, use the [latitude and longitude converter](/tools/dms-coordinate-converter/) first.

To decode a Geohash, paste the code and copy the center or either corner. The coordinate pairs are always in **latitude, longitude** order. GeoJSON uses the opposite order. All conversions run in your browser without sending coordinates to a map service.

## Why is the decoded point different?

A Geohash identifies a rectangular grid cell. Decoding `ezs42` gives its center at `42.60498046875, -5.60302734375`. Any point inside the cell shares the same code, so the original point cannot be recovered from the code alone. The southwest and northeast corners describe the bounding box.

## How does length affect precision?

Geohash alternates between splitting longitude and latitude, starting with longitude. Each character encodes five decisions and divides the previous cell into 32 smaller cells. Shortening the code gives a larger parent cell. The displayed size estimates width at the center latitude and height along a meridian using a spherical Earth model. Cells get narrower toward the poles.

Nearby points can fall on opposite sides of a grid boundary and have very different prefixes. To measure a distance, use the [GPS distance calculator](/tools/latitude-longitude-distance-calculator/) with the original coordinates.
