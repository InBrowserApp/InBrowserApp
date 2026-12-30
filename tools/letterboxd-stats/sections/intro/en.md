## Get your Letterboxd viewing stats

Open [Data settings on Letterboxd](https://letterboxd.com/settings/data/) and export your data. Extract the ZIP and choose the main `diary.csv`. The file stays in your browser. You can also load the example to try the charts without an account.

Select a year to see all twelve months, including months with no viewings. Copy the summary for your film journal. The summary includes counts and ratings, without movie titles or tags.

## What counts as a viewing?

Each diary entry counts once. Logging two films on Saturday adds two viewings and one viewing day. Watching one of them again on Sunday brings the total to three viewings across two days. A row counts as a rewatch only when `Rewatch` says `Yes`.

The charts use `Watched Date` in `YYYY-MM-DD` format. If a spreadsheet changed dates to values such as `03/04/21`, choose the month or day order used in your file. Two-digit years mean 2000–2099. If you are unsure, reopen the original CSV from the ZIP. If you log a December 31 screening on January 2, it still belongs to December. `Date` is when you logged the entry and `Year` is the film’s release year. Entries without a valid viewing date count toward the overall total but do not add a viewing day.

## How ratings are calculated

Only ratings from half a star to five stars in half-star steps count. For example, 4 stars, 3½ stars and one unrated viewing give an average of 3.75 across two ratings. The distribution shows how many times you gave each score.

The files `watched.csv` and `ratings.csv` do not contain the same viewing history. For a Netflix activity export, use [Netflix Viewing Stats](../netflix-viewing-stats/).
