## Turn a list of URLs into browser bookmarks

Paste one full web address per line, or open a UTF-8 TXT, CSV or TSV file. A plain list uses each URL as its bookmark title. To give the links names and organize them into folders, copy a table from Excel or Google Sheets, including its header row.

### Convert CSV to bookmarks with folders

Use the column names `URL`, `Title` and `Folder` in any order. Only `URL` is required. Separate columns with commas, semicolons or tabs. In a comma-separated file, put double quotes around a title containing a comma.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

This creates a Work folder containing News and a Reading subfolder with the guide. Use `/` between folder names, up to 20 levels. Leave the folder blank for a top-level bookmark. Matching paths share a folder. Repeated URLs are kept so the same resource can appear in different folders.

### Import the downloaded HTML file

Review any skipped records before downloading `bookmarks.html`. Only complete HTTP and HTTPS URLs without embedded login details are accepted. The preview shows up to 50 bookmarks. The download contains every accepted bookmark in Netscape Bookmarks HTML format.

In Chrome or Edge on a desktop, open the bookmarks or favorites manager and choose the option to import from an HTML file. In Firefox, open Manage Bookmarks, then Import and Backup and Import Bookmarks from HTML. Reimporting a file can create duplicates.

To collect addresses from notes, [extract URLs from text](/tools/url-extractor/). To check a spreadsheet before importing, open the [CSV Editor](/tools/csv-editor/).
