## Check a laser cutting drawing before sending it out

Open an SVG or ASCII DXF to inspect the vector outlines you plan to cut. The preview marks open ends and duplicate line segments, shows the drawing's width and height, and estimates total cut length. Try the example bracket to see the markers before checking your own drawing.

## Read the markers and cut length

- **Open ends** mark endpoints that do not meet another segment. Check that intended cut contours, including holes and slots, close. An engraving line may intentionally stay open.
- **Duplicate segments** mark line segments with the same endpoints in either direction. A cutting program may make more than one pass over that edge. Partially overlapping lines may require inspection in your editor.
- **Estimated cut length** adds the drawn vector segments, including duplicates and open paths. Curves are measured from their approximation. Machine travel, lead-ins and kerf compensation depend on your cutting setup.

Text, raster images, filled areas and other unsupported objects may be omitted. Convert text to outlines when it belongs in the cut geometry. Export the cutting outlines separately from engraving or construction layers when you want the report to describe only the cuts.

## Confirm drawing scale and sheet dimensions

The width and height measure the geometry. A border or stray line can make those measurements larger than the intended part. Use **Compare with sheet size** if you know the available dimensions in the drawing's orientation.

The checker reads DXF drawing units when they are present. If the DXF is unitless, select the units you used in your CAD editor. SVG length attributes follow standard SVG units, with pixel measurements based on 96 pixels per inch. Compare a known edge with the dimensions shown here before sending the file.

[SendCutSend file preparation guidelines](https://sendcutsend.com/guidelines/)
