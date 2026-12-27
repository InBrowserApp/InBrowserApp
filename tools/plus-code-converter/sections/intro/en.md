## Convert a Plus Code to GPS coordinates

A Plus Code, also called an Open Location Code, identifies a rectangular area. It can describe a delivery entrance or a meeting spot without a street address. Paste a full code including the plus sign to get the center and both corners. Coordinates stay in your browser.

For example, `8FVC2222+22` has its center at `47.0000625, 8.0000625`. The first number is latitude and the second is longitude. Every point inside the cell shares a code, so decoding cannot recover the original GPS reading.

## How to use a short Plus Code

A local address may show only `2222+22` followed by a place name. Enter just the code, then supply a nearby point such as `47, 8` for this example. The converter restores the missing prefix by finding the nearest matching cell. It does not look up place names.

The same short code can refer to many locations. A distant reference can produce the wrong result. Verify the recovered coordinates and share the full code when the recipient is elsewhere.

## Choose a precision

To generate a code, enter latitude and longitude in decimal degrees. For degrees, minutes and seconds, use the [coordinate converter](/tools/dms-coordinate-converter/) first. With decimal commas, enter `47,0000625; 8,0000625`.

The default 10 characters exclude the plus sign. This gives a cell about 14 meters high and up to 14 meters wide at the equator. An 11th character divides the cell into five rows and four columns. More digits cannot improve the accuracy of a GPS sensor. The [Open Location Code specification](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) defines up to 15 significant characters. For another grid format, use the [Geohash converter](/tools/geohash-encoder-decoder/).
