## How much filament is left on the spool?

Weigh the spool with its remaining filament. Remove clips and adapters first. Enter the empty spool weight (tare) from the manufacturer or weigh an identical empty reel. The net weight printed on a new spool is the amount of filament it originally held. Using that number as the tare would give the wrong result.

Subtract the empty spool weight from the measured weight. A spool weighing 500 g with a 200 g empty reel holds **300 g of filament**. If the slicer calls for 325 g, the print is 25 g short. Use the total for this material, including supports, brims and purging. A close match leaves little room for scale error or filament that cannot feed into the printer.

## Convert filament weight to length

Choose a material and check the filament diameter on the spool. The density presets are approximate. For blends and filled filaments, choose the custom option and use the density on the product data sheet.

A meter of round filament with diameter `d` in millimeters has a volume of `π × (d / 2)²` cubic centimeters. Multiply by density in g/cm³ to get grams per meter. Divide the remaining grams by that value to estimate the length. For 1.75 mm PLA at 1.24 g/cm³, 300 g is about **100.59 m**. Diameter and density affect the length estimate, while the measured weight stays the same.

Inspect the toolpaths in the [G-code Viewer](../gcode-viewer/) or use the [3D Printing Cost Calculator](../3d-printing-cost-calculator/) to price the job.
