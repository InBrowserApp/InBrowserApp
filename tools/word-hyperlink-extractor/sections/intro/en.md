## How to extract hyperlinks from a Word document

Choose an unencrypted `.docx` file up to 32 MiB. Search for a domain, a phrase or a document part. Copy a single destination, copy all matching destinations one per line or download the matching rows as a CSV. The original file stays unchanged.

For example, a contract might show **View terms** while the actual destination is `https://example.org/terms`. Search for `example.org` to review every reference to that site before publishing. Repeated links stay separate so you can find each occurrence.

## Finding a link in Word

The document part is the internal file name. The main text is usually in `word/document.xml`. A header such as `word/header1.xml` is read once even if it appears on several pages. Paragraph numbers start at 1 in each part and include blank paragraphs and table cells. They describe the stored structure, not printed page numbers.

## Which links are included?

The extractor reads standard Word hyperlinks in the main text, tables, headers, footers, footnotes and endnotes. A destination such as `#Appendix` points to a bookmark in the same document. Email links keep their `mailto:` prefix, and relative paths remain relative.

Plain text URLs, field codes, links attached directly to pictures or shapes and deleted text are excluded. For visible web addresses, paste the text into the [URL extractor](/tools/url-extractor/). For review notes, use the [Word comment extractor](/tools/word-comment-extractor/).

The browser does not visit or validate destinations. Review them before use. CSV export may add apostrophes to prevent spreadsheet formulas from running. Copy a destination directly to keep its original text.
