## How to create a CSS easing curve

Choose a preset or drag the two control points. You can also enter their coordinates directly. Select **Play** to compare your curve with linear motion over the same duration. Copy the value into a CSS transition or use it as the value of `animation-timing-function`.

For example, `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` makes a change to `transform` start slowly, speed up and then slow down. This curve is equivalent to `ease-in-out`. Change `300ms` to adjust the duration without changing the curve.

## How to read the graph

The horizontal axis shows elapsed time as a fraction of the duration. The vertical axis shows progress from the starting value to the ending value. A steeper section means faster change. The graph describes timing, not the path an object follows on screen.

The endpoints stay at `(0, 0)` and `(1, 1)`. The four numbers in `cubic-bezier(x1, y1, x2, y2)` describe the two intermediate control points. CSS requires both X coordinates to be between 0 and 1. Y can go outside that range. Try `cubic-bezier(0.34, 1.56, 0.64, 1)` to see an object pass its destination and settle back. Properties with limited ranges, such as opacity, may hide this effect.

## Which preset should I use?

Try `ease-out` for an element entering view quickly and slowing to a stop. Use `ease-in` for a departure that accelerates. Choose `linear` for a constant rate. When animating an interface, respect the user's `prefers-reduced-motion` setting. For a card hover effect, use the [CSS Box Shadow Generator](/tools/css-box-shadow-generator/) to design the two shadow states.
