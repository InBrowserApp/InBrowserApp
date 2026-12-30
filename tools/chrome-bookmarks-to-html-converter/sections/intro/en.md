## Turn a browser backup into an import file

If you have a copy of an old Chrome or Edge profile, you can move its bookmarks to another browser without opening that profile. Choose one `Bookmarks` or `Bookmarks.bak` file, check the preview and download `bookmarks.html`. The conversion runs locally.

### Which file should I choose?

- Work on a copy. In a Chromium profile folder such as `Default` or `Profile 1`, look for `Bookmarks` without an extension. For a running browser, the profile path appears at `chrome://version` or `edge://version`.
- If there is a `Bookmarks.bak` file, it may contain an earlier snapshot. Compare the two files separately. Only links still in the selected file can be recovered.
- An HTML export can be imported directly. For a list of URLs or a spreadsheet, use the [Bookmarks HTML Generator](../bookmarks-html-generator/).

### Import the HTML

In the destination browser, open its bookmarks or favorites manager and choose the option to import bookmarks from an HTML file. Select the downloaded file. Importing twice can create duplicates.

The HTML keeps folder nesting and link order. For example, two copies of the same link in different folders remain separate. The converter skips malformed entries, browser commands, local files and links with embedded usernames or passwords. Only HTTP and HTTPS links are included. Titles and URLs can contain private information, so keep the downloaded file secure. To examine it in a spreadsheet, use [Bookmarks to CSV](../bookmarks-to-csv-converter/).
