## How much plastic does a print move per second?

Use the line width from your slicer, which can differ from the nozzle diameter. Enter the layer height and the speed of a printed line in mm/s. Travel moves without extrusion do not count. The result is a volume of melted plastic per second (mm³/s). A flow multiplier of 100% means the slicer uses the nominal volume. Changing this percentage adjusts the amount extruded.

For a rectangular estimate, multiply width by height to get the cross-sectional area. Multiply that area by speed to get volumetric flow. With a 0.45 mm line and a 0.2 mm layer at 100 mm/s, the area is 0.09 mm² and the required flow is 9 mm³/s.

## Find the speed for your hotend

Divide the tested flow limit by the area. With the same dimensions, a limit of 12 mm³/s gives about 133.33 mm/s. Double the layer height and that speed halves in the rectangular model. Check wider infill and thicker first layers separately.

The example limit is illustrative. Test with the actual nozzle, filament and temperature and leave a margin for consistent extrusion. Acceleration, cooling and short paths can keep actual speed below this ceiling. Inspect the sliced paths in the [G-code Viewer](../gcode-viewer/) or check the spool with the [Remaining Filament Calculator](../remaining-filament-calculator/).

## When to use rounded ends

Some slicers model a line pressed against the previous layer as a rectangle with a semicircle on each side. For width w and height h, the area is `(w − h) × h + π × h² / 4`. With the example settings, this gives about 8.14 mm³/s. Choose the model that matches your slicer. A bridge strand suspended in air has a different shape.
