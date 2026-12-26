## Which PDF pages need color printing?

Choose a PDF to count pages with visible color. Review the thumbnails and select a page to move it between the color and black-and-white groups. The counts and page ranges update together. Your file stays unchanged.

For example, a five-page report has a color cover and two charts on pages 3 and 4. Copy `1, 3-4` into the print dialog for color and `2, 5` for black and white. The numbers refer to positions in the PDF starting at 1, even if the cover has no printed number.

## How the color check works

The browser renders each page on white, with the longer side limited to 900 pixels. A page counts as color if at least 12 pixels have a difference of 20 or more between their highest and lowest red, green and blue values on a scale of 0 to 255. Blank pages and neutral grays count as black and white.

This is a visual estimate. Small or pale marks can disappear at preview size, while scanner noise, links and logos can add color. Printers may use different rules for billing.

## Printing separate page ranges

Check the print preview before each job. Two separate jobs can change page order and double-sided pairing. To keep the document in order, try [Convert PDF to Grayscale](/tools/pdf-to-grayscale/) on selected pages. Use [Split PDF](/tools/pdf-splitter/) to save ranges as separate files.
