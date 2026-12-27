## Turn a playlist into a spreadsheet

Open a UTF-8 M3U or M3U8 file to review the first ten entries. Download the CSV to sort tracks by duration, check duplicate paths or compare channel groups in Excel or LibreOffice. Each nonblank line that does not start with `#` supplies a location. The converter keeps the original order and repeated entries.

For example, if `#EXTINF:183,Evening walk` is followed by `Music/walk.flac`, the row contains the title Evening walk, that relative path and a duration of 183 seconds. A plain path without metadata leaves the title and duration empty. Use the [M3U path converter](/tools/m3u-path-converter/) to update folder names after moving files.

## Which IPTV fields are included?

The CSV uses seven columns. `title`, `location`, `group` and `duration_seconds` are followed by `tvg-id`, `tvg-name` and `tvg-logo`. Titles can contain commas. A negative duration such as `-1` means the length is unknown and leaves the duration empty. Logo URLs are exported as text.

The converter reads `group-title` on an entry and supports `#EXTGRP` for a run of channels. An empty group directive or an explicit group title ends the previous grouping. Player options and other comments are omitted. An HLS manifest with `#EXT-X-` directives describes a stream and cannot be converted here. A channel in an ordinary playlist may still point to an HLS URL.

## Open the CSV in Excel

Import the CSV as UTF-8 with a comma delimiter. Set ID and location columns to text to keep leading zeros and prevent automatic conversions. Formula-like cells are protected with an apostrophe. Review private paths and access tokens before sharing. Files stay in your browser and no media addresses are contacted.

Use the [CSV editor](/tools/csv-editor/) to remove sensitive columns or the [CSV to XLSX converter](/tools/csv-to-xlsx-converter/) to create a workbook.
