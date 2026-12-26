## How to make a repeating CSS background

Choose a pattern and adjust the spacing. For dots, change the diameter. For a grid or stripes, change the line width. Use the color swatches or paste hex colors. Copy the CSS and place the declaration inside a rule such as `.card { … }`.

For example, choose Grid, set the spacing to 24 px and the line width to 1 px. The result looks like graph paper with a line every 24 CSS pixels in both directions. Doubling the spacing to 48 px keeps the lines just as thin.

## How do the patterns repeat?

A radial gradient makes a dot. Staggered dots use two offset layers. Two perpendicular linear gradients form a grid. Stripes repeat along the gradient axis, so changing the angle also changes the direction of the bands. A checkerboard uses a conic gradient with four quadrants. A 16 px square needs a 32 × 32 px tile to repeat both colors.

The browser draws these patterns without downloading an image. The `background` shorthand replaces earlier background settings on the same element. For a continuous color transition, try the [CSS gradient generator](../css-gradient-generator/).

## Can I place the pattern over a photo?

Choose a transparent background to leave the gaps clear. The preview shows the pattern over light and dark surfaces. Only the pattern goes into the CSS. To keep an existing photo, put the pattern on a separate overlay element above it.

Use the [color picker](../color-picker/) to match a brand color. For text on a pattern, [check the contrast](../color-contrast-checker/) against both colors. A solid area behind the text can help when one color is too close to the text color.
