## How to extract links from text

Paste a chat transcript, a newsletter or Markdown notes into **Source text**. The URL extractor lists web addresses in the order they appear, one per line. It runs in your browser and never opens the links. You can edit the source and see the list update immediately.

For example, `Read [the guide](https://example.org/guide).` gives `https://example.org/guide`. A second mention of that address counts as another match. With **Remove duplicates** on, only the first copy appears in the list. Turn it off to keep every occurrence, for example when checking how often a reference appears.

## Which addresses are included?

The extractor looks for `http://`, `https://` and `www.`. It leaves out email addresses, relative paths such as `/guide` and bare domains such as `example.org`. When copying from a web page, include the actual addresses. A link label such as “Read more” on its own contains no URL to extract.

Surrounding punctuation and unmatched closing brackets are normally left out. Parentheses inside a link such as `https://example.org/wiki/Paris_(Texas)` are kept. Plain text can be ambiguous. If the final period or question mark belongs to the address, check it against the source before using the list.

## Copy links or save a text file

**Copy URLs** puts the displayed list on your clipboard for a spreadsheet or document. **Download TXT** saves the same list as a UTF-8 text file. Neither action changes the source text.

The extractor preserves spelling, query parameters and fragments. For example, `www.example.org/news?id=7#today` keeps both the article ID and the section. Addresses that differ in case, parameters or a trailing slash count as different links. To remove campaign tags from HTTP and HTTPS links, use the [URL Tracking Parameter Remover](/tools/url-tracking-cleaner/). It leaves addresses starting with `www.` unchanged. To inspect one full URL, open the [URL Parser and Builder](/tools/url-parser-builder/).
