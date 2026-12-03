## Check what changed in your sitemap

Compare XML sitemaps before and after a redesign, CMS migration, or sitemap generator change. Find new URLs, spot pages that are no longer listed, and see which addresses appear more than once in either file. The comparison runs in your browser using the files or XML you provide.

## Compare your before and after files

Paste the original XML or choose **Open XML file** under **Before**. Add the newer version under **After**, then choose **Compare sitemaps**. Use **Load example** to see a sitemap that adds a category, drops an old page, and lists one URL twice.

For large sites, compare two sitemap indexes to see changes to the child sitemap URLs they list. To check individual pages, open the corresponding child sitemap from each version and compare those instead.

## Read the URL differences

**Added** and **Removed** show URLs unique to one version. **In both** lists URLs present in both. **Duplicates** counts occurrences in each file, so a URL can appear there and in another group. Filter by part of a URL and use **Copy URLs** to take the filtered list into a migration checklist or spreadsheet.

The comparison reads `<loc>` values and matches their full text after trimming surrounding whitespace. A different host, query string, or trailing slash counts as a different URL. Changes to `lastmod` or other fields leave the URL groups unchanged. If a URL is missing from the new sitemap, review whether the omission is intentional and check the live page separately.
