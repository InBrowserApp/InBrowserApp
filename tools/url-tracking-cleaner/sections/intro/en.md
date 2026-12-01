## How to remove tracking parameters from a link

Paste an HTTP or HTTPS address into **Links to clean**. To clean several URLs together, put one on each line. The result updates as you type and shows the number and names of the parameters removed. Select **Copy result** to copy the list. The tool edits text in your browser without opening the links.

## Which tracking parameters are removed?

The tool removes common campaign tags such as `utm_source` and `utm_campaign`, ad click IDs such as `fbclid` and `gclid`, and some share identifiers on sites such as YouTube, Instagram, Spotify, and Bilibili. For example, `https://example.com/search?q=coffee&utm_source=newsletter#results` becomes `https://example.com/search?q=coffee#results`. The search term and the fragment still point to the same results.

## What stays in a cleaned URL?

The tool preserves the path, fragment, and the spelling, encoding, and order of the query parameters it keeps. That includes examples such as YouTube timestamps and unfamiliar site parameters. URLs with common signature fields such as `X-Amz-Signature` or `sig` are kept intact because changing the query can break access. Unsupported addresses and other nonempty lines remain as entered.
