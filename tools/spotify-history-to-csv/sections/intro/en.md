## How to export Spotify listening history to Excel

Request your data from Spotify’s account privacy settings. Account data includes recent streaming history. For older plays, request extended streaming history. Open the downloaded ZIP here or select the history JSON files together. Look for names such as `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` and `Streaming_History_Audio_2023-2024_0.json`.

Download the CSV and open it in Excel or Google Sheets. If everything appears in one column, import it as UTF-8 with a comma delimiter. Each play gets its own row, including repeats and plays with zero milliseconds. Use one export at a time to avoid double counting overlapping downloads.

## What does a row mean?

The timestamp records when playback ended in UTC. The standard export gives minute precision. The duration is the time played, not the full length of a track. For example, `90000` milliseconds is 90 seconds. To compare listening time by artist, filter the `type` column to `track` so podcast shows are excluded. In a pivot table, group by `artist_or_show`, sum `ms_played` and divide by `3600000` for hours.

## Missing fields and privacy

A cell stays blank if the detail is missing or has an invalid format. Records without a valid end time or a nonnegative whole number of milliseconds are skipped. The CSV omits account, IP address, device and location fields. It still reveals listening habits, so review it before sharing. An apostrophe protects text that a spreadsheet might interpret as a formula.

For rankings and monthly totals, use [Spotify Listening Stats](../spotify-listening-stats/). To save an Excel workbook, use [CSV to XLSX](../csv-to-xlsx-converter/).
