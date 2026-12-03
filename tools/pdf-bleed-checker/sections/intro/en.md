## Check PDF bleed and finished size before printing

Open a print PDF and set the minimum bleed from your printer's specifications. The tool checks all four sides of each page and compares its finished width and height with the first page whose boxes can be measured. Turn on **Show pages to review** to find mismatched sizes, undefined print boxes, or sides that fall below the minimum. Select a page to see its measurements and box diagram. The PDF stays in your browser.

## What the PDF page boxes mean

**TrimBox** marks the intended cut and sets the finished size. **BleedBox** marks the outer limit of the bleed area. **MediaBox** is the full PDF page, which can include crop marks and space beyond the bleed. **CropBox** defines the area normally shown in a PDF viewer. When TrimBox or BleedBox is missing, the PDF defaults to CropBox, or to MediaBox if CropBox is also missing. The checker labels those defaults so you can tell what was explicitly exported.

## Read the bleed on each edge

A 210 × 297 mm A4 TrimBox centered inside a 216 × 303 mm BleedBox leaves 3 mm on each side. Offsetting either box changes the individual margins even if the box sizes stay the same. Check the side-by-side measurements against your printer's requirement. The diagram shows box geometry. Open the PDF itself to confirm that backgrounds or images reach into the bleed wherever the artwork should print to the edge.

If a page needs changes, adjust the document size or bleed settings in the source file, export it again with the print boxes, and check the new PDF.

[Adobe Acrobat print production tools](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
