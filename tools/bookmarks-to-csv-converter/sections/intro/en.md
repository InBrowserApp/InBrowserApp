## How to export browser bookmarks to a spreadsheet

In Chrome, open Bookmark Manager and choose **Export bookmarks** from its menu. In Edge, open Favorites and choose **Export favorites**. In Firefox, open the bookmarks library and use **Import and Backup** to export bookmarks to HTML. Choose HTML rather than a Firefox JSON backup.

Drop the UTF-8 HTML file here, check the preview and download the CSV. Open it in Excel, Numbers or Google Sheets to sort by folder or find repeated URLs. The converter reads the file locally without visiting saved pages or loading bookmark icons. The CSV may contain private links, so check it before sharing.

## What the CSV contains

Each web bookmark gets one row in the original order. The headers are `URL`, `Title`, `Folder` and `AddedUTC`. For example, a bookmark in a Standards folder inside Work has the path `Work/Standards`. Top-level links have an empty folder. Repeated addresses stay in the file even if the titles match.

Within a folder name, `/` becomes `~1` and `~` becomes `~0`. The Bookmarks HTML Generator uses the extra `FolderEncoding` column to restore these characters.

The converter reads `ADD_DATE` as Unix seconds and writes a UTC timestamp when available. Missing dates stay blank. Titles and paths that could start spreadsheet formulas get a leading apostrophe.

## Which entries are skipped?

The converter accepts HTTP and HTTPS links without embedded login details. It skips bookmarklets, local files and browser settings pages. Empty folders and separators do not create rows. The file limit is 20 MiB. Large exports with long repeated paths may also exceed the output limit.

To rebuild a browser import file after editing your spreadsheet, use the [Bookmarks HTML Generator](/tools/bookmarks-html-generator/). To collect links from an ordinary web page instead, use the [HTML Link Extractor](/tools/html-link-extractor/).
