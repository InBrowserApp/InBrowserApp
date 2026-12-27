## How to export Chrome history to CSV

In Google Takeout, select Chrome and include history. Download and extract the archive, then choose the history JSON file in the Chrome folder. It is often called `History.json`. The converter looks for the `Browser History` array, so the file name can vary. It cannot read a ZIP, a Chrome profile database or a Google My Activity export.

Check the preview and download the CSV. Each visit gets one row in the original order. Repeated visits stay separate. In Excel or another spreadsheet, group by `hostname` to count visits or sort by `visited_utc` to reconstruct a timeline. Visits do not measure time spent on a page.

## What do the columns mean?

- `visited_utc` converts `time_usec` from microseconds since the Unix epoch. For example, `1704067200123456` becomes `2024-01-01T00:00:00.123456Z`. Import both columns as text to retain all digits in Excel.
- `hostname` keeps subdomains. For `https://docs.example.org/guide` it is `docs.example.org`. Addresses without a recognizable host leave this cell blank and do not count toward unique hostnames.
- `title` and `url` identify the page. `page_transition` describes how Chrome recorded the visit, such as `LINK` or `TYPED`. Missing titles and transitions stay blank.

## Is browsing history private?

Processing runs locally. The converter never fetches pages or favicons and omits client IDs. The UTF-8 CSV uses commas and prefixes potentially formula-like text with an apostrophe. Review the full URLs and titles before sharing the file. They may contain search terms, private document links or account details.

For saved favorites use [Bookmarks to CSV](/tools/bookmarks-to-csv-converter/). To filter rows before sharing, open the result in the [CSV editor](/tools/csv-editor/).
