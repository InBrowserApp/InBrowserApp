## Compare two versions of a 3D model

Open or drop the **Original model** and the **Revised model** into their respective slots. Use STL, OBJ, GLB, or 3MF files. A self-contained GLB includes the data it needs in one file. For OBJ, the comparison uses the geometry from the selected file. Choose **Try an example** to compare two mounting plates with different widths and hole patterns.

## Inspect both models at the same scale

Drag either view to rotate both models together. Scroll or pinch to zoom, and use **Fit both models** to bring both models back into frame. Each model is centered in its own view. The two views share the same camera angle and use the same scale, so a visibly larger part stays larger. For a direct shape comparison, use versions exported in the same orientation.

## Read dimensions and mesh statistics

The dimensions show the overall extents in millimeters along the viewer’s X, Y, and Z axes, with Y pointing up. GLB and 3MF provide scale information in the file format. For STL or OBJ, choose the original export unit under **Source units** and which axis points up in the file under **Source up axis**. Millimeters are assumed until you choose another unit.

Use **Triangle count** to see how densely each mesh is tessellated. **File size** includes everything stored in the file, which can also include textures. To measure volume or check a mesh for holes and winding issues, open the [Mesh Volume & Topology Checker](../mesh-inspector/).
