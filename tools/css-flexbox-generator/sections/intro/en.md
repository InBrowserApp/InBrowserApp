## Center elements with CSS Flexbox

Choose the centered example and copy the CSS. Apply the `.container` class to the parent element or replace the selector with your own. Its direct children become flex items. To center a sign-in form vertically, give the parent some extra height, for example `min-height: 100dvh` for a full screen.

With `flex-direction: row` in horizontal writing, `justify-content` distributes space horizontally and `align-items` positions items vertically. Switch to `column` and the axes swap. The start of a row follows the document’s text direction. Reversing a row changes the visual order but leaves keyboard navigation in document order.

## Space out a toolbar or wrap tags

For a toolbar with two groups, `space-between` pushes them to opposite ends when space is available. A `gap` of 12px keeps at least 12 pixels between neighboring items. It adds no padding around the container. If the children grow to fill all the space, changing `justify-content` may have no visible effect.

Try the wrapping example and change the item count. With `flex-wrap: wrap`, items move to a new line when they no longer fit. Use `align-content` to position the lines as a group when there is extra space across the lines. It has no effect with `nowrap`.

Each flex line distributes space independently. If cards must line up in columns across several rows, try the [CSS Grid Generator](/tools/css-grid-generator/).
