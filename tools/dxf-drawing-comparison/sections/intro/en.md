## Compare two DXF revisions

Open or drop the earlier ASCII DXF into **Original drawing** and the later file into **Revised drawing**. The comparison starts when both files are selected. Try the sample pair to see a mounting plate revision with a moved hole and an added slot. Both drawings are processed on your device.

## Read the difference overlay

Added geometry appears in green, removed geometry appears in dashed red, and matching geometry appears in gray. Hide individual groups to see overlapping changes more clearly. Zoom in and drag to inspect a detail, or choose **Fit drawing** to restore the full overlay. Use **Changes by layer** to see where edits occurred. The counts refer to rendered shapes and line segments. One CAD object can contribute several segments.

## Keep revisions aligned

The overlay uses the model-space origin and drawing coordinates. When both files declare units, the tool accounts for their unit scales. If either file is unitless, the coordinates are compared in the same drawing units. A moved or rotated part shows its previous geometry as removed and its new geometry as added.

The comparison covers visible, supported 2D model-space geometry, including lines, curves, blocks, fills, and labels rendered as outlines. Check paper-space layouts and external references in your CAD app. Use the [DXF Viewer](../dxf-viewer/) to inspect a single drawing, or convert an AutoCAD drawing with the [DWG to DXF Converter](../dwg-to-dxf-converter/) before comparing it.
