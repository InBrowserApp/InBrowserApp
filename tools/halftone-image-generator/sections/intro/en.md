## How to make a halftone image

Open a still PNG, JPEG or WebP, or try the Apollo 11 photo. Start with **12 px** spacing and black ink on white paper for a newspaper effect. For a two-color comic poster, try dark blue ink on pale yellow paper. Choose contrasting colors so the subject remains easy to recognize.

Check the pattern at **Actual size** before downloading the PNG. A scaled preview can make the dots look gray or create wavy bands called moiré. The download keeps the original pixel dimensions. The PNG is opaque. Transparent pixels add no ink to the cell average, but a dot can extend over a transparent part of the same cell.

## How dot spacing changes the picture

A 1,200 px wide image has 100 columns of dots at 12 px spacing and 50 at 24 px. Smaller spacing keeps more detail in faces and lettering. Larger spacing makes the screen pattern more visible from a distance. [Resize the image](../image-resizer/) first if the final dimensions matter.

The generator averages brightness within each grid cell. A dark cell fills with ink from the center outward, while a light cell shows more paper. In a middle gray area, ink covers about half of each cell. Dots can touch in deep shadows. Pixels along a dot’s edge may blend the two colors.

## Halftone dots or dithering?

Halftone dots sit on a regular grid and vary in size. [Image dithering](../image-dithering/) spreads individual black and white pixels to suggest shades of gray, which works well for monochrome displays. For smooth transitions between two colors without visible dots, try the [Duotone Image Generator](../duotone-image-generator/).

This effect produces a flat PNG for artwork. It does not create separate CMYK plates or set a physical screen frequency for a printing press.
