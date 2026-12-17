## How to add a shadow to text

Choose a soft shadow, glow or stacked effect. Type a heading and set the text and background colors to match your page. The preview uses those colors, but **Copy CSS** copies only the `text-shadow` declaration. Paste it inside the CSS rule for your heading.

For example, `text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` places a black shadow 3 pixels below the letters with a 6-pixel blur radius and 30% opacity. The first offset moves the shadow right and the second moves it down. Negative values move it left or up. A blur radius of zero gives a sharp edge.

## Layer shadows for a glow or a solid edge

Add up to four layers and select a layer to edit it. The first shadow in the comma-separated list appears in front of the others, behind the text itself. Move a layer forward to put it closer to the letters in the painting order.

For a glow, set both offsets to zero and combine a narrow, bright shadow with a wider, softer one. For a stacked effect, use zero blur and increase both offsets on each successive layer. Check that the letters are still easy to read at the size you plan to use.

## Text shadow or box shadow?

The `text-shadow` property follows the letters and has no spread radius or inset option. To shade the rectangular panel behind the text, use the [CSS Box Shadow Generator](/tools/css-box-shadow-generator/).
