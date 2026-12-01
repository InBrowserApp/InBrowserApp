## Convert an IGES model to STEP

Open an `.igs` or `.iges` file, or choose **Try an IGES sample**. The converter loads the Open CASCADE CAD engine when conversion starts and writes a `.step` file, also known as STP. Choose **Download STEP** to import it into a CAD application or send it to someone who works with STEP. Your model stays on your device.

IGES and STEP are neutral CAD exchange formats for sharing models between applications. STEP stores the transferable curves, surfaces, shells, and solids as CAD geometry. The export focuses on geometry and topology. Native CAD feature history and IGES drawing annotations stay with the source file.

## Preserve physical dimensions

The converter reads the length unit declared in the IGES file and writes STEP coordinates in millimeters. A part that measures 2 inches across remains 50.8 mm across in the exported file. An IGES file with open surfaces can export as surfaces. Solid bodies that transfer successfully remain solid geometry.

## Inspect the converted STEP

Open the downloaded file with the [STEP Viewer](../step-viewer/) to check the shape and overall dimensions. Use the [IGES Viewer](../iges-viewer/) to inspect the source before conversion. If you need a lightweight model for web display, the [STEP to GLB Converter](../step-to-glb-converter/) can convert the STEP to a mesh. [Open CASCADE data exchange documentation](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
