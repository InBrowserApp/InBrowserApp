## Replace a color in an image

Open a still PNG, JPEG or WebP file. Select a pixel in the preview to pick its original color, or enter a six-digit hex code. Choose a replacement color or make matching pixels transparent. Compare the result with the original before downloading the PNG. Your image stays in the browser.

For example, to change a logo from orange to blue, enter `#FF8800` as the original color and `#2563EB` as the new color. With tolerance at zero, only exact RGB matches change. All areas with that color change, even if they are far apart.

## How does tolerance work?

Raise the tolerance gradually if a JPEG has slightly different shades around an edge. The slider sets the maximum distance between colors in RGB space as a percentage of the distance from black to white. At 100% every visible pixel matches. Each match takes the same new color, so a high setting can remove shading and texture.

## Make a solid color transparent

For a white background, pick white and select the transparency option. White details inside the subject will disappear too. For a photograph with a complex background, try the [Image Background Remover](/tools/image-background-remover/).

The checkerboard shows transparency and is not included in the PNG. Replacing a color preserves each pixel’s existing opacity. Making a color transparent removes the matching pixels completely. The download keeps the original pixel dimensions and uses 8 bits per channel.
