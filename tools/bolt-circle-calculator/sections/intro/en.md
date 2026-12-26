## How to lay out a bolt circle

The pitch circle diameter (PCD) is the diameter of the circle through the **centers** of the holes. A flange may have a much larger outside diameter. Enter the PCD and number of equally spaced holes, then set the center coordinates to match the origin in your drawing.

The first angle is measured from the positive X axis toward positive Y. Use 0° for the rightmost hole or 90° for the top one. Changing the numbering direction keeps the first hole fixed. The table always reports angles counterclockwise from positive X.

## Find the PCD from adjacent holes

Measure the straight distance between two neighboring centers, not the arc along the rim. For equal holes, measure across the two far edges along the line of centers and subtract one hole diameter. This works for odd hole counts too.

For N holes, the angular step is 360° / N. The adjacent distance is PCD × sin(180° / N). Divide that distance by the same sine to recover the PCD. Six holes spaced 50 mm apart give a 100 mm PCD and a 60° step.

## Check coordinates before machining

For angle θ and radius R = PCD / 2, add R × cos(θ) to the center X and R × sin(θ) to the center Y. With the example above centered at (0, 0), the first two holes at 0° and 60° are at (50, 0) and approximately (25, 43.30127) mm.

Copy the table or save it as CSV. With a hole diameter, the DXF includes only the hole circles in the selected units. Inspect it in the [DXF viewer](../dxf-viewer/) and verify scale, edge distances and clearances against your drawing. The calculator does not size fasteners or check load capacity. Use the [circle calculator](../circle-calculator/) for circumference and area.
