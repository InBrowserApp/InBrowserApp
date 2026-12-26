## How to add a white outline to a PNG

Drop in a still PNG or WebP with a transparent background. A white outline appears around the cutout. Adjust the width from 1 to 64 pixels and choose a color or enter a six-digit hex code. Download the result as a PNG. The checkerboard shows transparency and is not saved.

Try white on a logo for a dark page, or use a dark outline to separate a light product from a pale background. The preview scales to your screen. The downloaded image keeps the original pixels at their original size.

## Why does the canvas get larger?

The tool adds space equal to the outline width on every side so even a shape touching the edge has room for the stroke. A 600 × 400 image with a 12 px outline becomes **624 × 424 px**. Any existing transparent margins remain. Use [Trim Transparent Edges](../transparent-image-trimmer/) first to remove excess space.

## What happens to holes and soft edges?

Pixels with at least 50% opacity define the shape. A solid color layer extends out from that shape in every direction, with rounded corners and a softened outer edge. The original image sits on top, so the outline color can show through translucent areas. Narrow gaps and holes can close as the width increases. Use a thinner line to keep letters and small details separate.

A white background is still a background. For a photo without transparency, start with the [image background remover](../image-background-remover/). For a rectangular frame around the entire picture, use [Add Border to Image](../add-border-to-image/).

The tool works in your browser with still images up to 6 megapixels and 6000 pixels per side. The output is a raster PNG for digital use or printing. It does not include a vector cutting path.
