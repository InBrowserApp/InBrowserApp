## Open a 3D printing G-code file

Choose **Open G-code file** or drop a `.gcode`, `.gco`, or `.bgcode` file exported by your slicer. The viewer reads standard text G-code and Prusa’s binary G-code format locally in your browser. Choose **Try an example** to explore a stepped print and see how the paths change between layers.

## Inspect print layers and travel moves

Drag to rotate the 3D view, or choose **Top view** to check the footprint on the build plate. Move the **Print layer** slider to see the print up to that layer. Turn on **Current layer only** to isolate a single cross-section. Use this with the top view to check whether the first layer has the expected outlines and fill.

Turn on **Show travel moves** to see where the nozzle moves without depositing filament, such as between separate walls or islands. Leave travel moves hidden when you want to focus on the paths that deposit filament. **Fit view** brings the full print back into view after zooming or panning.

## G-code, BGCODE, and 3D model files

G-code is the output of a slicer for a particular printer setup. It records the tool’s movements in print order. A BGCODE file holds these instructions in a binary format. The preview focuses on extrusion printing paths, so it can help inspect a sliced job before printing.

To inspect the source model before slicing, use the [STL Viewer](../stl-viewer/) or the [3MF Viewer](../3mf-viewer/).
