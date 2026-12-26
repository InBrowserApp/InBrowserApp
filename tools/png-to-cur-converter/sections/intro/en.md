## How to make a Windows cursor from a PNG

Choose a PNG with a transparent background. Start with 32 × 32 pixels for a standard pointer, or try 48 or 64 pixels for a larger design. The converter centers the whole image in a square and adds transparent padding to the shorter side. If the pointer looks tiny, [trim empty margins](../transparent-image-trimmer/) first.

Select the tip of the arrow or the center of a crosshair in the enlarged preview. Move your mouse over the test area to check the alignment, then download the static `.cur` file. The image stays in your browser.

## Where should the hotspot go?

The hotspot is the single pixel Windows uses for clicks. Coordinates start at (0, 0) in the top left. X increases to the right and Y increases downward. For example, if an arrow tip is four pixels from the left edge and two from the top, set X to 4 and Y to 2. In a 32 × 32 cursor, each coordinate runs from 0 to 31.

## How to use a CUR file in Windows

Save the file somewhere permanent. Press **Win + R**, enter `main.cpl` and open the **Pointers** tab. Select a role such as **Normal Select**, choose **Browse**, open your CUR file and click **Apply**. Windows may scale the pointer according to display and accessibility settings.

Renaming a PNG or ICO file does not add a hotspot. Use the [ICO converter](../image-to-ico/) for application icons. Animated pointers use a different format, ANI.
