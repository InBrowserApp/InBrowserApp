## Build a type scale for a website

Start with the size of your body text, then choose a ratio. Try 1.125 for small differences between labels and paragraphs, or 1.25 for more contrast between headings. Set how many sizes you need above and below the base. Enter a real headline to see how the same words look in each size. The preview uses the browser’s available fonts.

## How the scale ratio works

Each step up multiplies the previous size by the ratio. Each step down divides by it. The formula is `size = base × ratio^step`. With a 16 px base and a ratio of 1.25, the first two larger sizes are 20 px and 25 px. One step below the base is 12.8 px. A small step on the scale can be too small for comfortable reading. Test your text at the intended size and zoom level.

## Use the CSS variables

The root size is the font size on the HTML element. It can differ from the base size of your body text. With a 16 px root, 20 px becomes `1.25rem`. Changing the root to 20 px makes the same 20 px step equal to `1rem`. The [PX, REM and EM Converter](../px-rem-em-converter/) can help you compare individual values.

Copy the generated `:root` block into your stylesheet. Use `font-size: var(--step-0);` for body text and `font-size: var(--step-2);` for a heading if your scale includes that step. Negative steps use names such as `--step--1`. The variables leave the root font size unchanged. For a heading that grows with viewport width, use the [CSS Clamp Calculator](../css-clamp-calculator/) to interpolate between two sizes.
