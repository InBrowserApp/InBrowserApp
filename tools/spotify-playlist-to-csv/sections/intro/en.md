## How to export Spotify playlists to CSV

Request **Account data** in Spotify’s privacy settings under **Download your data**. When the download is ready, open the ZIP here. If you already extracted it, select all the playlist files from the same download together, such as `Playlist1.json` and `Playlist2.json`. A public playlist URL or a streaming history file does not contain the required export data.

Choose all playlists or one list, then download the CSV. The file is a snapshot of the exported metadata. It contains no audio and does not change anything in Spotify. Your files are processed locally. Review playlist names and titles before sharing the spreadsheet.

## How the spreadsheet keeps playlist order

Each item gets one row, including repeated tracks. If the same track appears first and fourth, the CSV keeps both positions. To restore the original order after sorting, sort numerically by `playlist_number` and then `position`. The playlist number distinguishes lists with the same name within this conversion.

The file includes titles, artists or podcast shows, albums, dates added and Spotify URIs when present. Older exports and local tracks can have fewer details. Missing fields stay blank. An unrecognized item keeps its position with type `unknown`. Empty playlists have no rows. To see what you actually played, use [Spotify history to CSV](/tools/spotify-history-to-csv/).

## Open the file in Excel or Google Sheets

Import as UTF-8 with a comma delimiter if the columns do not separate automatically. Text that could run as a spreadsheet formula is protected with an apostrophe. To count how often a track appears across playlists, group by `spotify_uri` and exclude blank values. Use [CSV to XLSX](/tools/csv-to-xlsx-converter/) to save a workbook.
