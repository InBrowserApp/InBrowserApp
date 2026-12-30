## Find a Firefox bookmark backup

If you still have the Firefox profile, open `about:support` and open the profile folder. Look in `bookmarkbackups` for a file such as `bookmarks-2026-04-15_120_example.jsonlz4`. Copy the backup before you start. A manual Firefox bookmark backup ending in `.json` also works. A session file such as `recovery.jsonlz4` contains tabs and cannot be used here.

## Convert JSONLZ4 to HTML and import the bookmarks

Choose or drop the backup, check the bookmark count and preview, then download the HTML. The preview shows up to 20 links. For example, a link inside **Reading → Web standards** stays in that folder hierarchy. The HTML contains every supported link, even if it appears more than once.

In Firefox, open **Manage Bookmarks → Import and Backup → Import Bookmarks from HTML**. [Importing HTML](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) adds bookmarks. Firefox’s [Restore command](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) replaces your current collection. Importing twice can create duplicates. You can also import the HTML in Chrome or Edge.

## What the HTML preserves

The converter keeps folder order, titles, HTTP and HTTPS addresses, and valid Firefox bookmark creation dates. It skips separators, internal searches, other URL schemes and links with embedded credentials. Tags, keywords and icons are omitted. The file is processed locally. Keep both files private because addresses may contain personal details or access tokens.

To review links in a spreadsheet, use [Bookmarks to CSV](../bookmarks-to-csv-converter/) with the downloaded HTML. For a Chromium profile file named `Bookmarks` or `Bookmarks.bak`, use [Chrome Bookmarks to HTML](../chrome-bookmarks-to-html-converter/).
