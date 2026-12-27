## Turn Audacity labels into chapter timestamps

Export a label track as a standard TXT file in Audacity. Open it here or paste the rows. The converter detects the format from the first nonempty line and keeps the original order. Everything runs in your browser.

In a [standard Audacity label file](https://manual.audacityteam.org/man/importing_and_exporting_labels.html), tabs separate start seconds, end seconds and optional text. A point label has equal times. A region has a later end. The following region starts at 65.25 seconds.

```text
65.250000	80.500000	Recording tips
```

The result is `01:05.25–01:20.5 Recording tips`. To get `01:05 Recording tips` for a description, choose whole-second starts. This drops the end and rounds down. Keep the original file if you need precise timing.

## Import timestamps into Audacity

Paste one entry per line, such as `00:00 Welcome` or `1:02:03 Questions`. For a region, join the two times with a hyphen or en dash without spaces. Use up to six decimal places. Download the TXT file and import it as labels in Audacity. Chapter starts become point labels.

Keep actual tabs between columns in a label file. Use standard exports without frequency rows. Audio files, project files and SRT subtitle blocks are outside this format.

## Before publishing chapters

For [YouTube chapters](https://support.google.com/youtube/answer/9884579), start at `00:00`, provide at least three timestamps in ascending order and allow at least ten seconds for each chapter, including the last. Check the final duration against the video. For podcast show notes and JSON, send the chapter starts to the [Podcast Chapter Generator](/tools/podcast-chapter-generator/).
