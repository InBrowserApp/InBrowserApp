## How to crop an animated GIF

Choose a GIF and drag the edges of the selection on the first frame. Drag inside it to move the rectangle, or use **Center square** to start a square avatar. Choose **Crop GIF**, then **Play** to check that moving objects stay in view before downloading. You can adjust the selection and crop again from the original.

## Remove a border using pixel coordinates

Left and top measure the distance from the upper left corner. Width and height specify how much to keep. For example, to remove a 20-pixel border on all four sides of a 640 × 360 recording, enter 20 for both offsets, 600 for width and 320 for height. The same rectangle applies to every frame.

Cropping removes the outside area without stretching the remaining pixels. To fit the whole recording into a smaller space, use the [GIF Resizer](/tools/gif-resizer/) instead. To save individual stills, use the [Animation Frame Extractor](/tools/animation-frame-extractor/).

## Will the animation change?

The tool reconstructs each frame before cropping, including frames that update only part of the picture. It keeps the frame count, stored delays, loop count and transparent areas. Some players round very short delays. Encoding a new GIF can shift colors slightly and even increase file size. Try the [GIF Compressor](/tools/gif-compressor/) if you need a smaller file.

Processing runs locally in your browser. Use an animated GIF up to 25 MB, with each side at most 4,096 pixels. Width multiplied by height and frame count must be at most 100 million pixels.
