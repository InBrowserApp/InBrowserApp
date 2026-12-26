## How to posterize a photo

Choose a PNG, JPEG or WebP image, or try the example. Start with **4 levels per channel** to simplify a photo into blocks of color for a poster or painting reference. Try 2 for bold shapes or 8 to keep more detail in faces. Compare with the original at actual size before downloading the PNG.

## How many colors will the image have?

The filter rounds red, green and blue separately to the nearest available level. At 4 levels, each channel can be 0, 85, 170 or 255. A pixel with RGB values `(60, 150, 220)` becomes `(85, 170, 255)`. That gives up to **64 RGB combinations** across the image. The actual number depends on the source.

At 2 levels, a color photo can still have eight colors. For black and white dots, try [image dithering](../image-dithering/). For editable paths, open the result in the [image vectorizer](../image-vectorizer/).

The download keeps the original pixel dimensions and transparency. Colors along translucent edges can look different against a new background.
