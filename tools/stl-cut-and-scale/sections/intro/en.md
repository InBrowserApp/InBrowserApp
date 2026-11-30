## Split an STL for 3D printing

Open or drop an ASCII or binary `.stl` file. In **Cut**, choose the X, Y, or Z axis. The plane is perpendicular to the selected axis. Move the slider or enter a position in the model's original coordinates, then select **Cut model**. The preview separates the two pieces so you can inspect the new faces. Download either side as an STL, or save both and import them into your slicer.

This is useful when a model is too tall for your printer, when you want to print pieces in different orientations, or when you only need one section of a part. The cut adds faces where the plane crosses the solid. The exports retain their original positions, so they can be placed back together with software that preserves STL coordinates on import.

## Resize an STL by percentage

In **Scale**, enter a percentage and compare the resulting X, Y, and Z dimensions with the original size. Use 50% to halve every dimension, or 200% to double them. Scaling keeps the model's proportions and uses the file origin as its reference. STL stores coordinates without a unit label, so use the same length unit as your original model or slicer.

## Work with a closed mesh

A plane cut needs a closed solid with consistently oriented faces so the new surfaces can be filled. If your mesh has gaps or unexpected face orientation, try [STL Mesh Repair](/tools/stl-mesh-repair/) and check the result before cutting again. Scaling remains available for surface meshes. All processing runs in your browser.
