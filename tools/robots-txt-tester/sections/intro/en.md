## Can Googlebot crawl this URL?

Paste the rules from the site's `/robots.txt`, enter a full URL or a path such as `/shop/item`, then choose a crawler name. The result updates as you edit. Use the line number to find the rule that controls the decision. To draft a new file, open the [robots.txt generator](../robots-txt-generator/).

The tester applies the supplied rules to the path and query string. It ignores fragments such as `#reviews`. It does not contact the site, check HTTP responses or verify that the file belongs to this host. In production, the scheme, host and port must match.

## Which rule wins?

The tester combines groups with the same user-agent token, ignoring case. It uses the `*` group only if there is no exact group. Test a product token such as `Googlebot` or `Bingbot`, not a browser's full user-agent string. Individual crawlers may use aliases or other fallback groups.

Paths are case-sensitive. The longest matching pattern wins, with `Allow` winning ties. For example, `Disallow: /shop/` blocks `/shop/item`, but `Allow: /shop/public/` lets a crawler visit `/shop/public/catalog`. A blank `Disallow:` imposes no restriction.

An asterisk matches zero or more characters. A final dollar sign anchors the end. So `Disallow: /*.pdf$` blocks `/guide.pdf` but does not match `/guide.pdf?v=2`. The tester accepts up to 500 KiB and evaluates `User-agent`, `Allow` and `Disallow`. Other fields such as `Sitemap` do not decide crawl access.

## Can a blocked page still appear in search?

Yes. Search engines can discover its URL through links. A crawler blocked by robots.txt generally cannot read a page's `noindex` instruction. Use authentication for private content. For the matching rules, see [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) and [Google's examples](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).
