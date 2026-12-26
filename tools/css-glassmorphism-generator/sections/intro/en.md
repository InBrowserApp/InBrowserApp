## Make a frosted glass panel with CSS

Choose a light or dark tint, then adjust the blur and opacity over the sample or a photo from your device. Try 16 px of blur and 60% tint opacity for a card over a detailed photo. Increasing opacity hides more of the background. At 100% the panel is solid, so changing the blur has no visible effect.

Copy the CSS into your stylesheet and add `class="glass-panel"` to a card or navigation bar. Set the padding and layout in your own styles. Place a photo or [CSS gradient](/tools/css-gradient-generator/) behind the panel. The preview image stays in your browser and is not part of the copied CSS.

## Why is the text sharp but the background blurry?

The `backdrop-filter` property changes the pixels behind the panel. A translucent background lets those pixels show through. The panel’s own text and icons stay sharp. Setting `opacity` on the whole element would fade its contents too. To blur the image itself, use the [CSS filter generator](/tools/css-filter-generator/).

A flat color has no detail to blur. If the effect is missing, check that the panel overlaps the background and that a parent with its own opacity or filter is not limiting the backdrop. Blurring is a visual effect and cannot conceal sensitive content securely.

## Check the fallback and text contrast

The rule starts with a solid background. Browsers that support backdrop filters apply the glass effect unless a supported reduced-transparency preference requests a solid panel. Toggle the solid preview to compare the two versions without changing the code.

Check readability over the lightest and darkest areas, especially if the panel moves while scrolling. For normal text, aim for a contrast ratio of at least 4.5 to 1. Sample the rendered background behind the text and check it with the [color contrast checker](/tools/color-contrast-checker/).
