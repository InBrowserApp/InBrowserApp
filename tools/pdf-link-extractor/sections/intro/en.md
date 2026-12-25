## How to extract links from a PDF

Choose a PDF to see the web addresses behind clickable text and images. Search for a domain or part of a path to narrow the list. Copy one URL, copy all matches with one address per line, or download the matching URLs and their page numbers as a CSV. Copying the list and exporting include matches beyond the visible rows.

A report might link the words “Read the study” on pages 2 and 7 to `https://example.org/study`. The extractor lists that address once with both page numbers. Pages are counted from 1 in file order, including the cover. Printed page labels may differ.

## Which links appear in the list?

The tool reads HTTP and HTTPS destinations from PDF link annotations. The PDF reader can normalize addresses, for example by adding a trailing slash to a domain. Different query strings and fragments such as `#results` remain separate. Internal page jumps, bookmarks, email links and telephone numbers are excluded.

Some viewers automatically turn printed addresses into clickable text. If the PDF contains only the text, use [PDF Text Extractor](../pdf-text-extractor/) and then [Extract URLs from Text](../url-extractor/). A scan without a text layer may first need [PDF OCR](../pdf-ocr/).

## Review destinations before sharing

Compare the addresses with the visible labels before publishing a brochure or sending a report. The PDF stays in your browser. The tool displays links as text without opening them or checking whether they work. Review unfamiliar domains and remove private access tokens from any list you share.
