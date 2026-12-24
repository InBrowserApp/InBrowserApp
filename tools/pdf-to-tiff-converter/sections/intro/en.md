## How to convert a PDF to a multipage TIFF

Choose an unlocked PDF. Leave the page range blank to include the whole document, or enter `1–3, 5` to save four pages in one TIFF. Pages appear in document order and duplicate numbers are included only once. Check the first selected page in the preview, choose a resolution and convert. The PDF stays in your browser.

A multipage TIFF stores several images in one file. Some image viewers display only the first page. Use the [TIFF merger and splitter](/tools/tiff-merger-splitter/) to extract individual pages, or the [PDF to image converter](/tools/pdf-to-image-converter/) for separate PNG or JPG images.

## Which resolution should I choose?

Start with 200 DPI for everyday documents or choose 300 DPI for fine print. A US Letter page measures 8.5 × 11 inches. At 200 DPI it becomes 1700 × 2200 pixels. At 300 DPI it becomes 2550 × 3300 pixels. Higher resolution increases memory use and cannot restore detail missing from a scan.

Choose up to 100 pages from a PDF of at most 64 MiB. Each rendered page must fit within 8192 pixels per side and 16 megapixels. Compressed image data is limited to 128 MiB in total. Lower the resolution or split a large job into smaller page ranges if you reach a limit.

## What the TIFF contains

Each page is rendered on white as a 24-bit RGB image and compressed losslessly with Deflate. The file uses the chosen DPI for both dimensions. This color format is unsuitable for systems requiring a black-and-white CCITT Group 4 fax TIFF.

Selectable text, working links, interactive forms and digital signatures do not carry over as PDF features. Check the images before submitting them and keep the original PDF.
