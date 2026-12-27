## Measure a partial roll without unwinding it

Measure the full diameter across the center of the roll. Then measure the **outside diameter of the core**, including the tube wall. The hole through the middle is smaller. If the material is wound without a core, enter 0 for the core diameter.

Use the thickness of a single layer, including any adhesive or backing that stays on the roll. For thin film or paper, measure a stack of 20 layers and divide by 20. One mil is 0.001 inch or 25.4 µm. A paper weight in g/m² alone cannot tell you the thickness.

## How roll length is calculated

Viewed from the end, the material fills the area between two circles. Unwound, that same cross section is a long rectangle. Its length L times the layer thickness t equals the area of the ring. The roll width cancels out.

`L = π × (D² − d²) / (4t)`

Use the same unit for roll diameter D, core diameter d and thickness t. The calculator converts the measurements for you. With a 120 mm roll, a 40 mm core and 100 µm material, the radial thickness is 40 mm and the estimated length is **100.53 m**.

## Check a dispenser or estimate layer thickness

- Choose **Roll diameter** to check whether a known length fits. The outside diameter is `D = √(d² + 4Lt / π)`. Leave room for the roll to turn.
- Choose **Material thickness** if you know the original length of a full roll. This gives the effective thickness of one wound layer. Use it to estimate what remains on a similar roll.

The estimate assumes even winding. Air gaps, compression or a flattened roll can change the result. For wallpaper with pattern repeats, use the [wallpaper calculator](../wallpaper-calculator/) to plan cuts. For round 3D printer filament, estimate the [remaining filament by weight](../remaining-filament-calculator/).
