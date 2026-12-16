## How to remove HTML tags

Paste HTML source from a CMS, email template or webpage, or open a local UTF-8 `.html` or `.htm` file. The plain text updates as you edit. Copy it into a note or form, or download a UTF-8 TXT file. If you copied a formatted selection from a webpage, use the [Rich Text Paste Cleaner](/tools/rich-text-cleaner/) instead.

The converter removes tags and decodes character references. For example, `<p>A &amp; <strong>B</strong></p>` becomes **A & B**. Paragraphs stay separate, `<br>` starts a new line, and lists keep bullets or numbers. Tabs separate cells in simple tables. A `<pre>` block keeps its spaces and line breaks.

## How to keep link addresses

By default, `<a href="/map">Map</a>` becomes **Map**. Turn on **Include link URLs** to get `Map (/map)`. Relative addresses stay relative. Images contribute their alternative text when available. To keep headings and emphasis as formatting, use the [HTML to Markdown Converter](/tools/html-to-markdown-converter/).

## Why can the text differ from the webpage?

The browser parses the source locally without rendering the page, running scripts or requesting linked resources. It skips scripts, styles, document metadata and elements marked with the `hidden` attribute. CSS rules are not evaluated, so text hidden by a stylesheet can appear. Content loaded later by JavaScript may be missing. Treat the result as plain text because an encoded example like `&lt;b&gt;` becomes a literal `<b>`.
