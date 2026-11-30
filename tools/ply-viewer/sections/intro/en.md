## Open a PLY point cloud or mesh

Open or drop a `.ply` file to inspect it in 3D. The viewer reads text-based ASCII PLY and both little-endian and big-endian binary PLY. You can work with point clouds from scans and polygon meshes exported by 3D software. The file stays on your device. Try the built-in colored terrain sample to explore a point cloud first.

## Inspect points, surfaces, and colors

Drag to rotate and scroll or pinch to zoom. On a point cloud, adjust **Point size** to make sparse samples easier to see or separate dense points. Point size changes the preview on screen. For meshes, you can switch to wireframe or measure between two surface points.

PLY files can store a separate RGB color for each point or mesh vertex. The viewer uses those colors when present. Standard PLY geometry stores coordinates and can describe polygon faces connecting vertices. The viewer splits those polygons into triangles for display.

## Read counts and dimensions

**Points** counts the positions in a point cloud. Meshes show **Vertices** from the file and the number of **Triangles** in the displayed mesh. Overall dimensions use the coordinates in the file. PLY has no standard length unit, so use the unit from the original scanner or export settings to interpret the numbers.

For a mesh saved as STL, open the [STL Viewer](../stl-viewer/).
