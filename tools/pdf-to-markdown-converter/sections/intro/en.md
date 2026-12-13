## How to convert PDF to Markdown

Open a PDF with selectable text. The converter reads the pages on your device and shows the Markdown source. Check the headings and lists, then copy the result into your notes or download a UTF-8 `.md` file. You can review the formatting in the [Markdown previewer](../markdown-previewer/).

## Keep page references in your notes

Turn on page numbers to insert comments such as `<!-- page: 3 -->` before each page. They let you find a quotation in the original document and stay hidden in most rendered Markdown. Turn the option off for continuous notes. This changes the preview, the clipboard text and the downloaded file.

## Which PDFs work best?

Single-column reports, handouts and articles with a text layer work best. The converter estimates headings from type size, joins wrapped lines and recognizes simple bullets and numbered lists. It escapes Markdown punctuation in the source so that literal brackets and asterisks remain readable.

Columns can interleave, table cells can run together and headers or footers can repeat. Check these against the original. For rows and columns you can edit, try [Extract PDF Tables](../extract-pdf-tables/). Images, charts, embedded files and visual styling are omitted.

## What if a page is missing?

A scan may contain only an image. Pages without extractable body text are flagged. Use [PDF OCR](../pdf-ocr/) to add a searchable layer first, then open the resulting PDF here. For plain text without Markdown syntax, use the [PDF text extractor](../pdf-text-extractor/).
