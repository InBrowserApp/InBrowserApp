## Create a loading spinner for a web page

Choose a rotating ring, pulsing dots or moving bars. Set the width in pixels and the time for one cycle in milliseconds. A shorter duration makes the animation faster. Try **24 px and 900 ms** for a compact indicator next to “Saving changes…”.

Use the dark background to check how the color looks on another surface. The preview background and pause control stay in the generator. Only the spinner color goes into the CSS. The text inherits its color from your page, so [check its contrast](/tools/color-contrast-checker/) against the actual background.

## Where to put the HTML and CSS

Paste the CSS into your stylesheet and insert the HTML where the status should appear. The animation uses CSS keyframes. It needs no JavaScript library or image file. Your app controls when the status appears and when it is removed or replaced with a result.

The ring rotates once per cycle. The dots and bars use three elements with staggered delays. To use different designs on one page, give each set of classes and keyframes distinct names and update their references. Use the [CSS animation generator](/tools/css-animation-generator/) for a custom transition between two poses.

## Keep the loading message useful without motion

The generated HTML uses `role="status"` for a polite live region and `aria-hidden="true"` on the decorative shape. For reliable announcements, place an empty status region on the page first and update its contents when work starts. Avoid repeating the message on every animation cycle.

The animation runs only when `prefers-reduced-motion: no-preference` matches. With reduced motion, the shape stays still and the message remains visible. Use a spinner when the remaining work is unknown. If you know the percentage completed, a labeled `<progress>` element can give more useful feedback.
