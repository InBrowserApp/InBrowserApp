## How to get your Spotify listening history

In your Spotify account, open the privacy settings and request a data download. Account data includes recent streaming history. Choose extended streaming history for older years. When the download is ready, open the ZIP here or select the music JSON files together. Typical filenames include `StreamingHistory_music_0.json` and `Streaming_History_Audio_2023-2024_0.json`.

Use one export at a time. Overlapping downloads can count the same play twice. The files may contain IP addresses and device information. This tool reads them in your browser without connecting to your account.

## Explore your listening year by year

Choose a year to see monthly totals and up to ten artists and ten tracks ranked by listening time. Select all years to compare annual totals. Copy a summary of the selected period to save it outside the browser.

Time comes from `msPlayed` or `ms_played`. Playing a song for 90 seconds and later for 30 seconds contributes two plays and two minutes. Tracks are grouped by artist and title, so recordings with the same credit and title share one entry.

## Why totals can differ from Spotify Wrapped

Each play with positive time counts, including a track you skipped after a few seconds. The full duration goes to the month when playback ended in UTC. A song ending just after midnight on January 1 UTC counts toward the new year. Wrapped can use a different reporting window and counting rules.

The report excludes podcast episodes, audiobooks and records without a valid date, positive duration, artist or track title. For a row-by-row spreadsheet, open a history file in the [JSON to CSV converter](../json-to-csv-converter/). To inspect a saved playlist, use the [M3U to CSV converter](../m3u-to-csv-converter/).
