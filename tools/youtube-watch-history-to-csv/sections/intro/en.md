## Export YouTube watch history to Excel

In Google Takeout, select **YouTube and YouTube Music** and include history. Choose JSON if you want timestamps that are easier to sort. Download and unzip the archive. From the history folder, choose `watch-history.json` or `watch-history.html`. The file name may be translated. Use watch history, not search history.

Check the preview, then download the CSV. Import it into Excel as UTF-8 with a comma delimiter. Set the ID and time columns to text to preserve the original values. For an Excel workbook, use [CSV to XLSX](../csv-to-xlsx-converter/).

## What does each row represent?

Each entry with a recognized YouTube video link gets a row in file order. If you watched one video three times, you get three rows. Group by `video_id` to count repeat views or by `channel` to see which channels appear most often. A history entry does not tell you how long you watched.

- `watched_at` keeps the original watch time. JSON usually includes a UTC timestamp. HTML can show a local date and time zone.
- `video` keeps the linked title in HTML or the recorded activity text in JSON, which can include a word like “Watched”. `video_url` preserves the link.
- `channel` and `channel_url` stay blank when missing. Entries without a usable video link, including some removed videos, are skipped.

## Before sharing the CSV

The converter runs locally and never opens links. It prefixes possible spreadsheet formulas with an apostrophe (`video_id = '-abcdefghij`). Titles and links can still reveal private interests. Review the file in the [CSV editor](../csv-editor/) before sharing.
