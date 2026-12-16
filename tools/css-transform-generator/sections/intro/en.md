## How to generate a CSS transform

Move a slider or use the arrow keys for small changes. Choose a pivot in the nine-point grid, then copy the declarations into a CSS rule. The preview zooms out when necessary to keep the original and transformed boxes in view. This zoom is separate from the scale in your CSS.

For example, these declarations move a card 24 pixels to the right and rotate it 15 degrees around its top left corner.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Why does transform order matter?

The generator writes functions in a fixed order and omits those that have no effect. To follow a point on the element, start on the right with `scale()`, `skewY()`, `skewX()`, `rotate()`, then `translate()`. Putting the translation last in this calculation keeps horizontal and vertical movement aligned with the page axes. Swapping rotation and translation can change the final position.

## How does the transform origin work?

The default `transform-origin` is `50% 50%` for an HTML box. The first percentage measures from the left edge and the second from the top. Choose a corner to rotate the element like a hinged panel. Changing the origin has no visible effect on translation alone.

A transform changes how the element is drawn. Surrounding elements still use its original layout space. To ease the change between two states, try the [CSS Cubic Bézier Generator](/tools/css-cubic-bezier-generator/).
