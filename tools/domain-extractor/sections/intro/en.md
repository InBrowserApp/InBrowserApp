## Extract domains from a column of URLs

Paste one web address per line from a spreadsheet, bookmark list or report. The extractor removes the protocol, login details, port, path, query and fragment. It keeps the first occurrence of each domain in source order. Copy the results into a new column or download a plain text file.

For example, `https://shop.example.co.uk/cart?id=42` and `www.example.co.uk` produce one result, `example.co.uk`. Keep subdomains to get two hostnames instead, `shop.example.co.uk` and `www.example.co.uk`. Turn off duplicate removal to keep repeated matches.

## What counts as a domain?

The default result is the registrable domain, sometimes called the root domain. It includes the public suffix and one label to its left. Taking just the last two parts of a hostname would give `co.uk` for every site under that suffix.

The bundled Public Suffix List also includes private suffixes. For instance, `alice.github.io` and `bob.github.io` remain separate sites. Output is lowercase. International names use ASCII [Punycode](/tools/unicode-punycode-converter/), so `bücher.de` becomes `xn--bcher-kva.de`.

## Why are there fewer results than input lines?

The extractor accepts HTTP and HTTPS links, addresses starting with `//` and bare hostnames with optional paths. It skips blank lines, email addresses, IP addresses, invalid hostnames, suffixes without a site name and suffixes missing from the bundled list. Skipped lines leave no placeholder, even with duplicate removal off. Processing stays in your browser and does not check whether a website exists.

For links embedded in paragraphs, first [extract URLs from text](/tools/url-extractor/). For page source, use the [HTML link extractor](/tools/html-link-extractor/).
