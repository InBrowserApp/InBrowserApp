## See your year in books

On the [Goodreads export page](https://www.goodreads.com/review/import), choose **Export Library**. When the download is ready, save `goodreads_library_export.csv` and open it here. Use the original file so a spreadsheet app doesn't change the dates. Your reviews and private notes stay in your browser.

Compare book counts across years, then choose a year to see all twelve months, including months with no books finished. Copy the summary for a reading journal or use the [reading plan calculator](/tools/reading-plan-calculator/) to schedule your next book.

## Which books count?

Each row with `read` in `Exclusive Shelf` counts once, even if `Read Count` is higher. The export doesn't give a separate date for every reread. A book with a missing or invalid `Date Read` counts in the overall total and appears under **No completion date**. The date you added a book to your library can be years earlier and is never used as a substitute.

For example, if you finished two books in January and a third has no date, the overall total is three. January shows two. Check the dates in the [CSV editor](/tools/csv-editor/) if a year looks incomplete.

## How pages, ratings and authors are counted

The page total adds positive whole numbers from `Number of Pages`. If the three books have 240, 310 and an unknown number of pages, the total is **550 pages from two books**. Your average uses `My Rating` from 1 to 5. Ratings of 5, 4 and 0 give **4.5 out of 5** because zero means unrated.

The author list shows up to five names from `Author`, ranked by books read. Different spellings count separately. Coauthors listed only in `Additional Authors` are excluded.
