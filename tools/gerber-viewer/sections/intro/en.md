## Check a PCB fabrication package before ordering

Open the ZIP you plan to send to the board house, or select the individual Gerber and Excellon files together. The online Gerber viewer overlays the files at their exported coordinates. Keep the board outline visible and toggle copper, solder mask, silkscreen and drill layers to check how they line up. Use **Fit to view** to find the whole drawing, then zoom and drag to inspect a pad or mounting hole.

## Read the layers together

- **Board outline** shows the intended cut around the PCB. Compare its width and height with the design and look for internal cutouts.
- **Copper and solder mask** show copper features and mask openings. Compare the two on the same side when checking exposed pads.
- **Silkscreen** shows markings such as reference designators and polarity symbols. Toggle it with the mask layer to look for markings over exposed pads.
- **Excellon drill files** show hole and slot locations. Check that vias sit on their pads and mounting holes are in the intended position. Use **Mirror view** to inspect the other side while keeping the layers registered.

Try the sample board to see how the drill marks, copper and outline overlap before opening your own files.

## Export Gerber and drill files with a shared origin

Use extended Gerber (RS-274X or X2) for the artwork and Excellon for the drill data. When exporting both sets from your PCB editor, use the same origin. If the drills appear shifted or scaled, check the export origin, units and coordinate format, then reopen the updated files. Decimal Excellon coordinates avoid ambiguity when the drill header lacks a fixed-width format.

Use this preview to inspect the exported artwork. Run design-rule checks in your PCB editor and use the manufacturer's checks for its fabrication requirements.

[KiCad Gerber Viewer workflow](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Ucamco Gerber format documentation](https://www.ucamco.com/en/gerber)
