## Split a photo into separate images

Choose a still PNG, JPEG or WebP file, drag it onto the page or paste a screenshot. Set the number of rows and columns. The preview updates immediately. You can use up to 10 rows and 10 columns.

- **Panorama or carousel:** Use one row and three columns to split a 3,240 × 1,080 px photo into three 1,080 px squares.
- **Long screenshot:** Use one column and two rows to separate the top and bottom halves.
- **Photo grid:** Set three rows and three columns to make nine images.

Select a tile to see its exact pixel dimensions and download it as a PNG. The ZIP contains all tiles, numbered from left to right across each row, starting at the top. The preview numbers and lines stay out of the files.

## What if the image size is not divisible by the grid?

The splitter keeps the original resolution. It places each cut on a pixel boundary, so adjacent pieces can differ by one pixel. For example, splitting a 1,000 px wide photo into three columns gives widths of 333, 334 and 333 px. No edge pixels are skipped or shared.

For identical tile sizes, use the [Image Cropper](/tools/image-cropper/) first and choose a width and height divisible by the column and row counts. To extract game artwork with gaps or margins, use the [Sprite Sheet Packer & Splitter](/tools/sprite-sheet-tool/).

## File quality and privacy

The image stays in your browser. PNG output preserves transparency and avoids another round of JPEG compression. The files can be larger than the original JPEG. The input limit is 50 MiB and 40 megapixels. Very large tiles can exceed the canvas size supported by your browser. To arrange separate images into a single picture, use the [Image Combiner](/tools/image-combiner/).
