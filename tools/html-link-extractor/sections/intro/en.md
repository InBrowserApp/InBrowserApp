## How to extract links from HTML

Paste the source of an article, navigation menu or email template, or open a UTF-8 HTML file up to 2 MiB. The extractor lists links in document order, including duplicates. It reads the markup locally without loading images, running scripts or opening links.

Use **Copy URLs** for one destination per line. Choose **Download CSV** to review the destinations, link text and `rel` values together in a spreadsheet. Repeated links let you compare the labels used for the same destination.

## Convert relative links to full URLs

For example, paste this link and enter `https://example.org/docs/start` as the original page URL.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

The destination is `https://example.org/prices`, the link text is `Pricing` and the relationship is `nofollow`. If the first `<base href>` in the HTML is valid, it takes precedence. Without a base address, relative links stay relative.

## Which links are included?

The extractor reads nonempty `href` values on `<a>` and `<area>`. It includes web links, fragments, email and telephone links. It skips other schemes such as `javascript:` and `data:`. Image links can use alternative text. Labels come from the source and can differ from the rendered page.

Links created only by scripts are absent from static HTML. For plain text or Markdown, use [Extract URLs from Text](/tools/url-extractor/). To read the surrounding paragraphs, use [HTML to Text Converter](/tools/html-to-text-converter/).
