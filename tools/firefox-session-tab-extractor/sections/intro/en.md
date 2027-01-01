## Find your Firefox session backup

If Firefox opens without your tabs, try **History → Restore Previous Session** first. If you have a backup and want to keep your current windows, you can extract the saved addresses as bookmarks. This tool reads a file you choose and leaves your Firefox profile untouched.

On desktop, enter `about:support` in Firefox and open the profile folder. Look in `sessionstore-backups` for files such as `recovery.jsonlz4`, `recovery.baklz4` and `previous.jsonlz4`. You may also find `sessionstore.jsonlz4` in the profile folder when Firefox is closed. Copy the files to a safe place before restarting Firefox, as newer sessions can overwrite backups.

## Which tabs are recovered?

Choose one copy or an uncompressed Firefox session in JSON format. The preview shows up to 20 tabs. Each saved window gets a numbered folder such as `Firefox 1`. If you visited A, B and C in one tab and went back to B, only B appears. Two tabs showing B give you two bookmarks.

The export keeps HTTP and HTTPS links in tab order. It skips internal pages, local files and URLs with embedded login details. Closed tabs, closed windows, private windows and the rest of each tab’s history are excluded. The HTML cannot restore sign-ins, forms or tab groups.

## Open the recovered pages

Download `bookmarks.html`. In Firefox, open **Manage Bookmarks → Import and Backup → Import Bookmarks from HTML**. Importing adds bookmarks. Importing twice creates duplicates. Keep the backup and HTML private because page titles and URLs can contain personal information.

A file from `bookmarkbackups` contains saved bookmarks instead of open tabs. Use the [Firefox bookmarks converter](/tools/firefox-bookmarks-to-html-converter/) for that file. For a spreadsheet of recovered links, convert the downloaded HTML with [Bookmarks to CSV](/tools/bookmarks-to-csv-converter/).
