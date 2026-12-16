## Round the corners of a card or button

Start with a preset, then move a slider or focus it and use the arrow keys. Unlink the corners to edit them individually. The preview uses the same `border-radius` value you copy. Paste the declaration inside a CSS rule for your element. A visible border is optional.

Use `24px` for a fixed radius. For a pill button, use a pixel radius at least half the button’s height. With a button that is wider than it is tall, the browser reduces oversized radii until the ends form semicircles. By contrast, `50%` makes an ellipse on a rectangle and a circle on a square.

## How to read border-radius shorthand

Four values go clockwise from the top left, regardless of text direction. The generator shortens repeated values when possible.

- `border-radius: 24px;` rounds all four corners equally.
- `border-radius: 40px 0;` rounds the top left and bottom right and leaves the other two corners square.
- `border-radius: 8px 16px 24px;` uses 16 pixels for both the top right and bottom left.

## When to use a slash

Separate the horizontal and vertical radii to draw elliptical corners. In `border-radius: 30% / 15%;` each curve spans 30% of the box width and 15% of its height. Each side of the slash follows the same corner order. Switching units keeps the numbers and changes their meaning.

If two curves would overlap along any edge, the browser scales all radii down by the same factor. Check the shape at your element’s actual dimensions, especially when using percentages. To style the same card, try the [CSS Box Shadow Generator](/tools/css-box-shadow-generator/) or [CSS Gradient Generator](/tools/css-gradient-generator/).
