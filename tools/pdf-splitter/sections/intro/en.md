## Split a PDF into chapters or extract selected pages

Open a PDF and choose **Split by bookmarks** to turn a bookmarked manual, report or book into separate chapter files. To keep just a few pages, use **Page ranges** or the page grid. Both methods run locally in your browser.

## How to split a PDF by bookmarks

1. Select **Split by bookmarks**. Start with level 1 for the main chapters. If the PDF has nested bookmarks, choosing level 2 includes both chapters and their subsections.
2. Check the filenames and page ranges. Each file ends just before the next chapter starts. Numbers at the start of filenames keep the files in page order, even when titles repeat.
3. Choose **Create ZIP**, then **Download ZIP** to save the separate PDFs.

For example, if a 20-page report has chapter bookmarks on pages 3, 8 and 15, the ZIP contains the front matter on pages 1–2 and three chapters on pages 3–7, 8–14 and 15–20. Bookmarks on the same page create only one split. A bookmark halfway down a page starts the chapter at the top of that page.

Direct links to pages outside each output file are removed when pages are copied. A printed table of contents may have no PDF bookmarks. External links and bookmarks without a page destination are skipped. To set your own chapter starts, add bookmarks in the [PDF Bookmark Editor](../pdf-bookmark-editor/) or enter the ranges yourself.

## How page ranges work

Use comma-separated page numbers and inclusive ranges. `1-3,5,8-10` selects
pages 1, 2, 3, 5, 8, 9, and 10. A page can appear only once in the expression,
and descending ranges such as `7-4` are rejected so the output order stays
clear and predictable.

For a single output PDF, the selected pages are copied into one new document in
the order shown by the range expression. For multiple output PDFs, "one file per
range" keeps each typed segment together, while "one file per page" creates a
separate PDF for every selected page.

## Privacy notes

The PDF is processed locally in your browser and is not uploaded by this tool.
Generated download links are temporary object URLs that exist only in the
current tab. Review the resulting files before sharing them, because copied
pages can still contain embedded metadata, annotations, form values, or hidden
content from the original document.

## Limitations

Encrypted, password-protected, or damaged PDFs may not open in the browser-side
PDF library. This splitter copies pages into new PDFs, but it is not a visual
redaction tool and does not guarantee removal of all document metadata. For
legal redaction, accessibility repair, or advanced optimization, use a dedicated
PDF editor after splitting.
