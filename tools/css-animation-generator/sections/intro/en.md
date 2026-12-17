## Create a CSS animation with two keyframes

Choose a preset and edit the start and end separately. For a card that slides up into view, start with a vertical offset of 40 px and 0% opacity. End at 0 px and 100% opacity. Positive offsets move the element right or down. A scale of 100% keeps its original size.

Set the duration and timing function, then play the preview. Pause to inspect the movement or restart to watch it from the beginning. Editing a value stops playback so you can see the selected keyframe. Reset restores the chosen preset.

## Apply the animation to an element

Copy the CSS into your stylesheet and add the class `animated` to an element, for example `<div class="animated">Hello</div>`. The `@keyframes` rule defines the two states. The `animation` shorthand applies them to the class. To use several generated animations on one page, give each class and keyframe rule a distinct name and update the reference in the shorthand.

The animation replaces any existing transform and opacity while it applies. If the element already uses a transform for layout, animate a wrapper instead. The sample assumes left-to-right layout. CSS rotation can run in the opposite direction in a right-to-left context.

## Timing, repetition and reduced motion

Use `ease-out` for an entrance or `linear` for a steady spin. A single run keeps the last keyframe. A loop jumps back to the start after each run. Alternating playback reverses direction each time, so a full round trip takes twice the selected duration.

The preview runs only when requested. The copied class runs automatically only when `prefers-reduced-motion: no-preference` matches. Keep the unanimated element usable and provide a way to pause continuous motion on your page.

Try the [CSS Transform Generator](/tools/css-transform-generator/) to explore transform origins or the [CSS Cubic Bézier Generator](/tools/css-cubic-bezier-generator/) to design a custom timing function for your stylesheet.
