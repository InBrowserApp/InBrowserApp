## Design a button for your page

Choose a starting style, then change the button text and colors. The color picker and six-digit hex fields control the same colors. Adjust padding to add space inside the border. For example, 12 px of vertical padding and 24 px of horizontal padding give the text twice as much room on each side as above and below.

Move the pointer over the preview or switch to the hover state on a touchscreen. Press Tab to focus the button and see its focus ring. The preview has no action attached.

## Check both background colors

The two ratios compare the text with the default and hover backgrounds. Each result uses the WCAG AA threshold for normal text, at least 4.5 to 1, even when you increase the font size. White on #2563eb passes, but white on #93c5fd fails.

These checks only cover the label. Check the button edge and the focus ring against the background of your own page too. Use the [Color Contrast Checker](/tools/color-contrast-checker/) to compare other color pairs.

## Use the HTML and CSS

Paste the HTML where you want the button and add the CSS to your stylesheet. Keep the class name the same in both. The button inherits the page’s font family, so line breaks may change.

The HTML uses `type="button"` to avoid submitting a form. Connect it to your own action, or use `type="submit"` for a form submission. For navigation, use a link with an `href` and the same class. Keep the `:focus-visible` rule so keyboard users can see where they are.
