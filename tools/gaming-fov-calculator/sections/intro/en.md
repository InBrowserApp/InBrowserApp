## Convert horizontal and vertical FOV

Field of view (FOV) measures how much of the game world fits on screen. Horizontal FOV spans the left and right edges. Vertical FOV spans the top and bottom. Choose the angle your game gives you, enter it in degrees and set the aspect ratio of the game window. Read the other angle to match the view in a game that uses a different axis.

For example, 90° horizontal on a 16:9 display corresponds to about 58.72° vertical. The same 90° horizontal at 3440 × 1440 gives about 45.43° vertical. Enter the actual width and height because the marketing label 21:9 is only approximate for that resolution.

## Set up a flat monitor for sim racing

Choose the monitor option, enter the visible diagonal in inches and measure from your eyes to the center of the panel in your normal driving position. A 27-inch 16:9 monitor at 60 cm subtends about 52.96° horizontally and 31.30° vertically. Sitting closer increases both angles. Use the [Screen Size & PPI Calculator](../screen-size-ppi-calculator/) to check the panel dimensions.

These values assume a centered view of one flat screen. Curved displays, angled side monitors and games that use a fixed reference ratio or a slider instead of degrees need separate settings. FOV changes the view. For mouse settings, use the [eDPI Calculator](../edpi-calculator/).

## How the angles are calculated

For a perspective camera with square pixels, the ratio of the half-angle tangents equals the width-to-height ratio. With horizontal angle H and vertical angle V, `tan(H / 2) = tan(V / 2) × width / height`. For a physical screen, divide half its width by the viewing distance and take twice the arctangent to get H. Use the screen height in the same formula for V.
