## Check PCB assembly files before ordering

Open a PCB bill of materials (BOM) and the corresponding component placement list (CPL), also called a pick-and-place or centroid file. The checker matches component reference designators such as `R1`, `C12` and `U3`. It shows which designators occur on only one side, flags duplicates in either file and checks that the placement rows contain numeric X and Y coordinates.

Use exports for the same board revision and the same set of components you intend to assemble. Files are read locally in the browser.

## Read the comparison

- **Missing from CPL** means the BOM lists a component for which no placement row was found. Check whether the footprint was excluded from the position export or whether the designator changed.
- **Missing from BOM** means a placement has no corresponding materials entry. Check whether both files came from the same design revision and assembly variant.
- **Duplicate designator** means a designator appears more than once in the same file. Use the reported rows to find the repeated entry, including duplicates within a grouped BOM row.
- **Missing or invalid X/Y** means a placement row has a blank or unreadable coordinate. Zero and negative coordinates are valid when they use your board's placement origin.

A test point, fiducial or component marked DNP (do not populate) may be present in only one file by design. Use the report to decide which differences need a correction. Check rotation, board side and part numbers in your PCB editor or assembly service.

## Prepare the BOM and placement exports

Choose CSV, TSV or XLSX files, or use a KiCad text position file for the CPL. Common headings include `Designator`, `Reference` and `Ref` for reference designators, and `Mid X` / `Mid Y` or `PosX` / `PosY` for placement coordinates. The checker uses the first worksheet with the required columns in an XLSX file.

A BOM cell such as `R1, R2, R3` counts as three designators. Upload the placement table with one designator per row. Try the example files to see how a grouped BOM, a repeated placement and an incomplete coordinate appear in the report.

[JLCPCB pick-and-place file requirements](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [KiCad PCB Editor export documentation](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
