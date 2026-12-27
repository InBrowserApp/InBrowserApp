## How to make a duotone photo

Choose a still PNG, JPEG or WebP, or try the example. Pick a color pair, then adjust **Shadows** and **Highlights** to suit your design. Use **Reverse colors** to put the lighter color in the shadows. Compare with the original and download the result as a PNG at the original pixel dimensions.

For a poster or article header, try deep violet shadows and warm yellow highlights. For a more subtle tint, lower the strength so some original color shows through. You can sample colors from a logo with the [image palette extractor](/tools/image-palette-extractor/).

## How the two colors map to brightness

At full strength, black maps to the shadow color and white to the highlight color. Each pixel between them takes a blend of the two colors. The filter weights the red, green and blue channels by 0.299, 0.587 and 0.114 to estimate brightness. With black and white endpoints, a pure red pixel becomes a gray with an RGB value of 76 in each channel.

If the photo looks flat, choose colors farther apart in brightness or [adjust the contrast](/tools/image-brightness-contrast/) first. Two colors of similar brightness can hide details even when their hues are very different.

## Does the PNG contain only two colors?

A digital duotone includes intermediate shades, which preserve smooth gradients in skin, clouds and shadows. For a pattern made of black and white dots, try [image dithering](/tools/image-dithering/). The PNG contains RGB pixels with the original transparency. It does not include separate spot-color plates for two-ink printing.

Processing stays in this browser. The editor accepts still images up to 64 MiB and 12 megapixels, with neither side longer than 8,192 pixels.
