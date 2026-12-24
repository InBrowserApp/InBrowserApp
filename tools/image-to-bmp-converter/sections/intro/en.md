## Convert PNG, JPG or WebP to BMP

Choose a still image, drop it onto the page or paste it from the clipboard. Select the color depth and check the BMP preview before downloading. Conversion runs locally and keeps the image dimensions. Transparent pixels become white and partially transparent edges blend into white.

## Which BMP color depth should I use?

- **24-bit color** stores red, green and blue with 8 bits per channel. Choose this for photos or software that requires an uncompressed RGB bitmap.
- **8-bit grayscale** uses a palette of 256 shades of gray. It works well for scans and devices that expect grayscale. An application requiring an 8-bit color palette may need a different file.
- **1-bit black and white** uses two colors. Try it for line drawings, logos or monochrome displays. Pixels darker than the threshold become black. Raise the threshold to bring back faint lines or lower it to remove light speckles.

## File size and compatibility

The converter writes an uncompressed Windows BMP with a 40-byte information header. Rows are stored bottom up and padded to a multiple of four bytes. An 800 × 600 image needs about 1.44 MB in 24-bit color and 60 KB in 1-bit mode. Converting a JPEG cannot restore detail already lost to compression.

Check the required dimensions and bit depth for your device. Use the [Image Resizer](/tools/image-resizer/) first if necessary. To keep transparency, use the [PNG converter](/tools/image-to-png-converter/).
