## Check an EPUB before sharing or publishing it

Choose or drop an `.epub` file to check its structure and content in your browser. The validator supports EPUB 2 and EPUB 3 and checks the ZIP container, package metadata, reading order, navigation, and references to resources such as images. You can check an unpublished manuscript without uploading the ebook.

## Read the validation report

Start with fatal errors and errors, then review warnings. Each finding has a code and a description, with the file, line, and column when the validator can identify them. Diagnostic details are provided in English. For example, a report that points to an image reference in `chapter.xhtml` helps you find the affected chapter and check the path to the image.

Download the complete JSON report to share with an editor or to keep a record of your checks. After making corrections in your ebook editor, use **Check another EPUB** to check the revised copy.

## Prepare an EPUB for distribution

A clean browser report is a useful first check. This tool uses the browser-based EPUBCheck-TS implementation. Run the [official W3C EPUBCheck](https://www.w3.org/publishing/epubcheck/) for formal conformance checks and check the requirements of your distributor. Validation checks the EPUB format. Open the book in an [EPUB Reader](/tools/epub-reader/) to inspect its layout and reading order, and review accessibility separately.
