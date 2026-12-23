## How to invert colors in an image

Choose a still PNG, JPEG or WebP, drop it here or paste an image from the clipboard. Compare the original with the negative, then download the inverted PNG at the original pixel dimensions. Processing stays in your browser.

Use this to turn a dark screenshot into a light printout, reverse black and white line art or preview a scanned black-and-white negative. Every color changes. To adjust just one color, use the [Image Color Replacer](/tools/image-color-replacer/).

## What happens to each pixel?

For each red, green and blue channel, subtract its 8-bit value from 255. Black becomes white, red becomes cyan and `RGB(32, 100, 220)` becomes `RGB(223, 155, 35)`. The image stays in the same orientation.

Opacity stays the same. Fully transparent areas remain invisible. Browser color conversion and rounding around translucent edges can slightly change RGB values. The PNG contains the rendered pixels. Original camera metadata is not copied.

## Can I turn a film negative into a positive?

Inverting a monochrome scan gives a positive image. Color film often has an orange mask that simple inversion cannot correct. For a monochrome scan with faded blacks, adjust the [brightness and contrast](/tools/image-brightness-contrast/) after inversion.

Use files up to 64 MiB and 12 megapixels, with neither side longer than 8192 pixels. For larger files, [resize the image](/tools/image-resizer/) first.
