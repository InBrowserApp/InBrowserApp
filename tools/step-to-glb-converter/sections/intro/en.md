## Convert STEP or STP to GLB

Choose **Open file** or drop a `.step` or `.stp` model onto the converter. The conversion runs in your browser and keeps the file on your device. Export an assembly as a single STEP file with all its parts included. Choose **Try an example** to convert the mounting bracket, then select **Download GLB** and open the result in the [GLB / glTF Viewer](../gltf-viewer/).

## Check scale and orientation

A GLB is a single binary glTF file that packages a 3D scene for web viewers and other apps. GLB uses meters, so a 60 mm edge in the STEP model is 0.06 m in the GLB. The converter maps the STEP Z axis to glTF’s Y-up convention. Parts keep their placement relative to one another.

## What the GLB carries over

The converter turns supported CAD surfaces into triangles, keeps parts as separate meshes, and carries over supported body and face colors. Curved surfaces become a mesh approximation. Keep the STEP file for editing or measuring the original CAD surfaces.

To inspect the CAD model before conversion, open the [STEP Viewer](../step-viewer/). For a slicer that takes STL, use the [STEP to STL Converter](../step-to-stl-converter/).
