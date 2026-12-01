## Combine SVG icons into one sprite

Choose two or more SVG files, or try the example. The generator puts each icon in a `<symbol>` element. It suggests a unique symbol ID from each filename, keeps each icon's viewBox and aspect ratio, and renames internal references to keep gradients, masks, and clipping paths separate. Check the previews and remove any icon you do not want to include.

## Download the sprite and reuse icons in HTML

Download `sprite.svg` and put it on the same site as your HTML. Use the copy button beside an icon to get an `<svg>` element with a `<use>` reference such as `sprite.svg#home`. Adjust the asset path and the width and height to fit your page. The copied snippet treats the icon as decorative. If the icon conveys meaning by itself, give the outer SVG a text label and remove `aria-hidden`.

## Prepare SVGs for a reusable icon set

Use self-contained SVG icons with a `viewBox` or explicit dimensions. Static CSS rules can be moved onto the elements they style. For styles that depend on media queries or interaction, convert the icon to static SVG attributes or inline styles before adding it. Scripts, editor metadata, and embedded HTML are left out. Files are processed in your browser.
