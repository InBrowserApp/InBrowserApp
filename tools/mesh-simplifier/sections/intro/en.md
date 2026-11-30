## Reduce triangles in an STL or OBJ mesh

Open or drop an ASCII or binary `.stl` file or an `.obj` file with polygon faces. Set **Triangles to keep** and select **Simplify mesh**. A target of 20% asks to keep about one fifth of the triangles. This can make a dense scan easier to share or bring a high-polygon model into a slicer or editor.

The simplifier collapses edges within a shape error limit and keeps the boundaries of open surfaces. The target is a guide. Thin features, sharp corners, or open edges may need more triangles. Compare the actual counts after processing to see how much geometry was removed.

## Compare the shape before downloading

Switch between **Original** and **Simplified** to inspect the same view. Turn on **Wireframe** to see where the triangles were reduced. Rotate the model and check features that matter for your use, such as small holes, edges, and the outline of a scanned part.

Save the result as STL or OBJ in the original file's coordinate system. OBJ output contains triangle geometry. Material assignments, UV coordinates, and textures are left out. The model is processed on your device. To inspect a mesh for holes or other topology problems, open the [Mesh Inspector](/tools/mesh-inspector/).
