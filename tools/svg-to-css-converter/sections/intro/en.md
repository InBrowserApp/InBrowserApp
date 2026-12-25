## Use an SVG as a CSS background

Paste an `<svg>` element, choose `background-image` and copy the declaration into a CSS rule. The converter adds the SVG namespace if the root has none. The preview shows the source image, before your page applies sizing or masking.

Try the sample icon on a button. Set `background-repeat: no-repeat;`, `background-position: center;` and `background-size: 24px 24px;` to show a single centered icon. Keep the SVG’s `viewBox` so it scales as intended.

## Why does the data URL contain %23?

A data URL embeds the image in the stylesheet. The part after `data:image/svg+xml,` is percent-encoded UTF-8. A literal `#` starts a URL fragment, so a color like `#2563eb` becomes `%232563eb`. Quotes and line breaks are encoded too. Use the **Data URL** option when you only need the URL, without the CSS property or `url()` wrapper.

## Change the icon color with a mask

An SVG loaded as a background is a separate image and does not inherit the surrounding text color. For a single-color icon, copy `mask-image` onto an element with a width and height. Add `background-color: currentColor;`, `mask-size: contain;` and `mask-repeat: no-repeat;`. The opaque areas reveal the element’s color and transparent areas hide it.

Small, self-contained icons work best. External fonts and linked images may be unavailable in image mode. Encoding does not remove scripts or make untrusted SVG safe to insert into HTML. Use the [SVG optimizer](/tools/svg-optimizer/) to reduce the source size or the [file to data URI converter](/tools/file-to-data-uri-converter/) for a Base64 file URL.
