## How to turn a height map into a normal map

Choose a still PNG, JPEG or WebP, or load the embossed tile example. A grayscale height map works best. Lighter pixels represent raised areas. If a groove appears raised in your renderer, invert the height. Adjust strength and inspect the result at actual size before downloading the PNG.

A normal map changes how light falls on a surface without adding geometry. On a brick wall it can suggest recessed mortar, but it cannot change the outline of the wall. With a color photograph, the tool uses brightness as height. Painted details, shadows and reflections can create unwanted bumps.

## OpenGL or DirectX?

Choose **OpenGL (+Y)** for a renderer that expects the green channel to point up, such as Godot. Choose **DirectX (−Y)** for the opposite convention. If the lighting looks reversed vertically, switch formats or flip green on import, but avoid doing both. Import the PNG as a normal map or non-color data so the renderer reads the channels as directions.

## Reading the colors and edges

A Sobel filter measures the slope in a 3 × 3 neighborhood. Strength scales the slopes before the direction is normalized. Red, green and blue encode the X, Y and Z components in tangent space. Flat areas are blue-violet, with RGB values of `128, 128, 255`. The browser reads 8-bit channels, treats transparency as black and exports an opaque PNG at the input dimensions.

For a repeating texture, enable edge wrapping to sample across opposite sides. This assumes the source already tiles. Otherwise the filter repeats the nearest edge pixel. To adjust contrast first, use the [brightness and contrast tool](../image-brightness-contrast/). To inspect an existing GPU texture, open the [DDS and KTX2 Viewer](../dds-ktx2-viewer/).
