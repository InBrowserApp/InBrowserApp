## How to mix two colors

Pick two colors or paste their HEX codes. Both `#09F` and `0099FF` give the same blue. Move the slider to set the share of the second color, or select a swatch to try a preset ratio. At 0% you get the first color, and at 100% you get the second.

For a lighter button background, start with a brand color and mix in white. Try black instead to make a darker shade. Check the contrast with your text before using the result.

## Why the mixing method changes the result

**sRGB** averages the encoded red, green and blue channels by weight. A 50% mix of `#FF0000` and `#0000FF` gives `#800080` after rounding. This is a convenient way to find a midpoint between two RGB codes.

**Linear sRGB** converts each channel to light intensity before mixing, then converts back. An equal blend of black and white gives `#BCBCBC` in linear sRGB and `#808080` in sRGB. The difference is easiest to see when the two colors are far apart.

## Which value should I copy?

HEX and RGB describe the same solid color, rounded to 8 bits per channel. Copy the CSS expression to keep the mixing method and proportions editable. For example, `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` uses three parts red and one part blue. CSS can retain fractional channel values until rendering.

This mixer works with opaque screen colors. Physical paint depends on pigments and lighting, so the same proportions can look different on paper.
