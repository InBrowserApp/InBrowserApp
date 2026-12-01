## Merge 3MF parts into one assembly

Choose **Merge parts**, then open one or more `.3mf` files. The tool groups the placed objects into a single 3MF assembly and keeps their positions, rotations, and sizes. For example, parts positioned to fit together in a CAD program retain that arrangement in the new file. Choose **Download 3MF** to save the assembly. You can try the example to see the workflow with multiple parts.

## Split a 3MF into individual parts

Choose **Split parts** and open a 3MF. Each placed build object becomes a separate file. When the build contains one assembly made of components, the tool separates its direct components and keeps their final placement. Repeated placements of the same object can become separate downloads. A mesh stored as one object stays together. Save a part individually or choose **Download parts ZIP** to save them together.

## Keep size, placement, and materials

The exported files use millimeters and retain the source models' physical sizes. For example, a 1-inch-wide part measures 25.4 mm after export. The tool preserves mesh geometry, component placement, and supported 3MF material resources such as base colors and textures. Slicer profiles and printer settings are configured when you import the result. All processing happens on your device.

Use the [3MF Viewer](../3mf-viewer/) to inspect the exported assembly or an individual part. [3MF format specifications](https://3mf.io/spec/) · [PrusaSlicer guide to parts and objects](https://help.prusa3d.com/article/split-to-objects-parts_1751)
