## How to posterize a photo

Choose a PNG, JPEG or WebP image, or try the example. Start with **4 levels per channel** to simplify a photo into blocks of color for a poster or painting reference. Try 2 for bold shapes or 8 to keep more detail in faces. Compare with the original at actual size before downloading the PNG.

## How many colors will the image have?

The filter rounds red, green and blue separately to the nearest available level. At 4 levels, each channel can be 0, 85, 170 or 255. A pixel with RGB values `(60, 150, 220)` becomes `(85, 170, 255)`. Opaque pixels can have up to **64 RGB combinations**. The actual number depends on the source.

At 2 levels, opaque pixels can still have eight colors. For black and white dots, try [image dithering](../image-dithering/). For editable paths, open the result in the [image vectorizer](../image-vectorizer/).

The download keeps the original pixel dimensions and transparency. When saving the PNG, the browser may round RGB values on partially transparent pixels, including those along soft edges.
