## How to download your Netflix viewing history

Open your Netflix account in a browser. Under Profiles, choose the profile you want to analyze and open Watch history. Scroll to the bottom and select Download All. Follow the [Netflix instructions](https://help.netflix.com/en/node/101917) if the menu labels differ. Open the resulting CSV here, usually named `NetflixViewingHistory.csv`. No account connection is needed.

Use the single-profile file with a header, a title and a date, in that order. The larger account data export called `ViewingActivity.csv` has a different layout. Open one file at a time. The analysis runs locally and clearing the report removes it from the page.

## Explore your viewing year

Compare annual counts or select a year for a monthly breakdown. Expand a busy date to see up to ten entries from that day. The summary includes up to five busiest dates, with the latest date first in a tie. Copying the summary leaves out the titles.

If three episodes appear on Friday and one film on Saturday, that gives four entries, two active days and a two-day streak. A repeated row adds an entry but does not add a new title or day. Titles are compared in full after trimming spaces. The file contains no duration, so it cannot tell you hours watched or whether you finished a film.

## Dates and streaks

The longest streak counts consecutive calendar days with at least one entry. It can cross New Year when all years are selected. Choosing a year limits the streak to that year.

If a date like `03/04/24` could mean March 4 or April 3 and the rest of the file does not settle the order, choose month first or day first. Two-digit years are read as 2000–2099. For edited exports, use the [date format converter](/tools/date-format-converter/) to standardize dates and the [CSV editor](/tools/csv-editor/) to inspect the columns.
