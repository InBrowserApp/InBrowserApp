## Convert PLY to STL or OBJ

Choose **Open PLY file** or drop an ASCII or binary `.ply` file. Select STL or OBJ in **Output format**, then download the converted file. Use **Try an example** to convert a small ramp made of polygon faces. You can switch output formats using the same input file. Conversion runs locally in your browser.

## Choose the output for your model

Use STL for a surface mesh you want to open in a slicer. The converter triangulates polygon faces and writes a binary STL. If you bring a point cloud without faces, use OBJ to keep the points and open the file in an OBJ reader that supports point data. Use a surface reconstruction tool first when you need a printable mesh from a point cloud.

## What happens to scale, normals and colors?

Both outputs keep the source axes and coordinate units. If the PLY uses millimeters, import the result as millimeters in your next app. STL uses single-precision coordinates and stores the faces and their normals. OBJ carries surface geometry and any vertex normals supplied by the PLY. These exports carry geometry, so use the [PLY Viewer](../ply-viewer/) to inspect colors in the original file.
