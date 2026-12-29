## How to export browser history to CSV

Use a copy of your own desktop browser profile. Find the profile folder first, then fully quit that browser before copying the database. Recent visits can otherwise remain in a separate write-ahead log. Open this tool again and choose the copy.

- **Chrome or Edge** — Find Profile Path at `chrome://version` or `edge://version`. Copy the file named `History` with no extension from that folder.
- **Firefox** — Open `about:support` and find the profile folder. Copy `places.sqlite`. Only visits are exported, not bookmarks.

For a Google Takeout JSON file, use [Chrome History to CSV](../chrome-history-to-csv-converter/). For a bookmarks HTML export, use [Bookmarks to CSV](../bookmarks-to-csv-converter/).

## What does each row represent?

Each recorded visit gets one row, newest first. Two visits to the same page produce two rows. The title comes from the page record and may have changed since the visit. A visit tells you when a page opened, not how long you spent there.

The converter accounts for the different starting dates used by Chromium and Firefox. For example, `visited_utc` may read `2024-01-01T00:00:00.123456Z`. Import that column as text in Excel to preserve all six fractional digits. Group by `hostname` to count visits to each host.

## Before sharing your CSV

The database stays in this browser. The CSV includes complete addresses, which can contain search terms, private links or account details. Review the `url` and `title` columns in the [CSV editor](../csv-editor/) before sharing. Text that could be interpreted as a spreadsheet formula is prefixed with an apostrophe.
