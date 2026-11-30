## Convert a DWG file to DXF

Select **Choose DWG file** or drop a `.dwg` drawing onto the converter. When the conversion finishes, select **Download DXF**. The output keeps the original filename stem. Try the bracket example to turn `bracket.dwg` into `bracket.dxf`. The conversion runs locally in your browser.

## What the DXF file contains

DWG is the native drawing format used by AutoCAD. DXF is a drawing interchange format that other CAD, vector and fabrication software can read. This tool writes text-based ASCII DXF and keeps the source drawing's format version. It carries over supported geometry, text, blocks and layers with their drawing coordinates.

Keep your original DWG. Custom objects and external references depend on the authoring software and accompanying files. If the receiving application requires a specific older DXF version, choose that version in your CAD application's export settings.

## Check the converted drawing

Open the downloaded file in the [DXF Viewer](../dxf-viewer/) to check the 2D geometry and layers. Use the [DWG Viewer](../dwg-viewer/) to inspect the original drawing, or the [DXF to SVG Converter](../dxf-to-svg-converter/) to export selected layers as a vector image.
