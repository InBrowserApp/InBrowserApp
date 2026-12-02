## Convert a DWG drawing to SVG

Choose **Open DWG file** or drop a `.dwg` drawing. Select **Try an example** to open a bracket with a profile, holes, centerlines and labels. Preview the drawing, then choose **Download SVG** to save a vector file for a web page, document or vector editor. The source drawing is processed on your device.

## Choose the layers to keep

Use **Layers** to include only the parts you need. For example, keep the profile and holes for an illustration, or also include the centerlines and labels for an annotated drawing. The SVG exports the selected layers in separately named vector groups.

## Keep the drawing scale

When the DWG declares a length unit such as millimeters or inches, the SVG expresses the physical dimensions in millimeters. Unitless files use drawing coordinates in the SVG viewBox. The preview fits the drawing on screen, and the SVG includes a small margin around the selected geometry.

## What part of a DWG can this tool export?

The converter reads common 2D model-space geometry, including supported lines, polylines, arcs, circles, blocks and text. Supported text becomes vector outlines using available fonts, so it can look different from the original. For a paper-space sheet, export or move the needed geometry into model space in your CAD app first. Bring externally referenced drawings into the DWG before converting. A DWG that consists of 3D solids needs a 2D drawing export first.
