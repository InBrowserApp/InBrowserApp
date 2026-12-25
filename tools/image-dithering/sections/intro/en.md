## Turn a photo into black and white dots

Choose a still PNG, JPEG or WebP, or try the sample. Start at **100%** to keep shading in faces and skies. Lower the strength for cleaner outlines in a logo. At **0%**, a single brightness threshold turns each pixel black or white.

Compare the result with the original and switch to actual size to inspect the dot pattern. The fitted preview may look gray because the browser scales neighboring dots together. Download the PNG to keep the original pixel dimensions.

## How Floyd–Steinberg dithering works

Each pixel is composited over white and converted to a brightness value. The nearest black or white value replaces it. At full strength, the difference is passed to four neighboring pixels that have yet to be processed. The pixel to the right receives 7/16, and the three pixels below receive 3/16, 5/16 and 1/16 from left to right.

For example, a patch of medium gray becomes a mixture of black and white dots. Viewed from a distance, the pattern suggests a middle tone even though the output contains only two colors.

## Preparing artwork for e-paper or thermal printing

[Resize the image](/tools/image-resizer/) to the device resolution first. For an 800 × 480 display, prepare an 800 × 480 image before dithering. Resizing afterward can blur the pattern and reintroduce gray.

The PNG uses opaque black and white pixels. Its file encoding may use more than one bit per pixel. If your software requires a 1-bit BMP, open the downloaded PNG in the [BMP converter](/tools/image-to-bmp-converter/) and choose the 1-bit option.
