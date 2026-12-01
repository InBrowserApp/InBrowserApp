## Convert SVG outlines to DXF

Open or drop a vector `.svg` file, or try the mounting plate example. Check the outline preview and size, choose millimeters or inches, and select **Download DXF**. The ASCII DXF contains editable polylines for opening in CAD software and preparing designs for a laser cutter or CNC router.

## How does SVG scale carry over?

The converter uses the SVG page size and viewBox to place the geometry. Pixel dimensions use 96 pixels per inch. For example, a 96-pixel-wide outline exports at 25.4 mm or 1 in. Switching the unit changes the coordinate values and the DXF unit setting while preserving physical size. Check the dimensions in your CAD or cutting software before machining.

## What gets converted?

Paths, rectangles, circles, ellipses, lines, and polygons become polylines. SVG transform attributes on groups are applied, and closed outlines stay closed. Curves are approximated with short straight segments, so the file opens in applications that work with polylines. The preview shows this geometry without SVG colors, fills, or stroke thickness.

Convert text and linked symbols to paths in your vector editor before opening the SVG. Raster images, clipped or masked content, nested SVGs, and shapes positioned through CSS are skipped. Export CSS-based geometry as paths from your editor to include it. Use the [DXF Viewer](../dxf-viewer/) to inspect the exported drawing, or try the [DXF to SVG Converter](../dxf-to-svg-converter/) for the reverse conversion.
