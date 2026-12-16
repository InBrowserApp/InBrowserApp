## How to create a CSS clipping path

Choose a starting shape and drag its numbered points. Select a point to adjust its X and Y coordinates with the sliders, or focus a point and press an arrow key to move it by one percentage point. Choose the same starting shape again to reset it.

**Add point** inserts a new point halfway to the next one, including on the closing edge from the last point to the first. Move it to create a notch or a new corner. **Remove point** deletes the selected point until three remain. Use the point selector to reach overlapping points.

## How polygon coordinates work

Copy the declaration into a CSS rule for an image, banner or other element. For example, this triangle has a tip at the center of the top edge and a base along the bottom:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Each pair gives the horizontal distance from the left and the vertical distance from the top. The browser connects the points in order and closes the polygon. If edges cross, move the points back into outline order. Percentages scale with the width and height of the element, so a square preview stretches on a wide banner.

Clipping hides the area outside the polygon, including any text there. The original rectangular box still takes up space in the layout. For rounded corners, try the [CSS Border Radius Generator](/tools/css-border-radius-generator/). To fill the shape with a color blend, use the [CSS Gradient Generator](/tools/css-gradient-generator/).
