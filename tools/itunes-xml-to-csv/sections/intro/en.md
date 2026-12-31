## Export a library or playlist as XML

In Music on Mac, choose **File → Library → Export Library**. For a single playlist, select it, choose **File → Library → Export Playlist** and pick XML as the format. You can also open an older iTunes Music Library.xml backup. An iTunes .itl database or a .musiclibrary package needs to be exported as XML first.

Choose the XML file, preview the tracks and download a CSV. You do not need to sign in or have the audio files. For an M3U or M3U8 playlist, use the [M3U to CSV converter](../m3u-to-csv-converter/).

## Why can the row count change?

All tracks gives one row per entry in the Tracks dictionary, in XML order. Selecting a playlist follows its list of track IDs instead. For example, IDs 42, 7 and 42 produce three rows even though there are only two distinct tracks. References to missing tracks are counted and skipped. Smart playlists use the items saved in the export. The rules are not run again.

## Read the CSV in Excel

Sort by play count to find frequent listens or by date added to review recent additions. A blank field means the export omitted that value. A rating of 80 on the 0–100 scale corresponds to four out of five stars. Duration is in milliseconds, so 180000 means three minutes.

Import the CSV as UTF-8 with commas and treat IDs as text. Cells that look like formulas are protected with an apostrophe. Local paths are excluded, but listening history can still be personal. Review the file before sharing it or [convert CSV to an Excel workbook](../csv-to-xlsx-converter/).
