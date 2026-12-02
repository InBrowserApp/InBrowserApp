## Convert STEP or STP to Wavefront OBJ

Choose **Open file** or drop a `.step` or `.stp` model. For an assembly, export one STEP file with its parts included before converting. Use **Try an example** to convert a mounting bracket, then download the `.obj` file and open it in the [OBJ Viewer](../obj-viewer/) or in your 3D modeling software. The converter runs locally in your browser.

## Keep part placement, scale and axes

OBJ stores unitless coordinates. This converter expresses them in millimeters, so a 60 mm edge has a coordinate length of 60 in the OBJ. Choose millimeters when importing the file, or apply the appropriate scale when your project uses meters. The conversion keeps the STEP model's axes and the parts' placement. If your importer asks for an up axis, match the source model's orientation.

## What the OBJ carries over

The converter triangulates supported CAD surfaces, writes named objects for the exported parts, and includes vertex normals where available. Curved surfaces become triangles, so keep the STEP file for editing and measuring the original CAD geometry. The `.obj` contains geometry. For supported body and face colors in a single file, use the [STEP to GLB Converter](../step-to-glb-converter/).
