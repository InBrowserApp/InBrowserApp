## How to remove duplicate bookmarks

Export bookmarks from Chrome’s Bookmark Manager, Edge’s Favorites menu or Firefox’s Library as an HTML file. Keep that export as a backup. Open it here to compare repeated URLs and review the titles and folders before downloading a new file.

By default, the first copy in each folder stays in place. If you saved the same URL twice in **Reading** and once in **Work**, the result keeps one in each folder. Comparing across all folders keeps just one copy. First and last refer to file order, regardless of the date added.

## Which URLs count as duplicates?

The tool compares the full address after decoding HTML entities and trimming surrounding whitespace. Different titles can point to the same URL. Differences in capitalization, protocol, trailing slashes, query parameters or fragments keep links separate. For example, `https://example.org/guide#setup` and `https://example.org/guide#faq` remain distinct.

Only HTTP and HTTPS bookmarks without embedded login details are supported. The new file preserves folder nesting, link order, titles and valid added dates. Bookmarklets, local files, icons, tags, descriptions and separators are left out. Check the excluded link count before using the result.

## Import the cleaned HTML file

Use your browser’s import bookmarks from HTML option. Importing usually adds to the bookmarks already there. Test in a separate profile before changing your main collection. The tool cannot edit or delete bookmarks in your browser.

For a spreadsheet view, use [Bookmarks to CSV](../bookmarks-to-csv-converter/). To turn a list of web addresses into an import file, use the [Bookmarks HTML Generator](../bookmarks-html-generator/).
