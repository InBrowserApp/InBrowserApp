## How to fix subtitles that drift out of sync

1. Choose an SRT or standalone WebVTT file. The tool fills in two current subtitle times from the beginning and end of the file. You can edit them to use two lines you recognize.
2. For each sync point, find the same line in the video and enter when it should begin in **Correct video time**. Choose two moments far apart in the same cut.
3. Compare the timing preview, then download the corrected subtitle file in the original format. Your file stays on your device.

## Example of a gradual timing correction

Suppose the subtitle at 00:00:10.000 belongs at 00:00:11.000 in the video, and the subtitle at 00:01:50.000 belongs at 00:01:53.000. Enter these as the two pairs. A subtitle at 00:01:00.000 will move to 00:01:02.000. Both start and end times move along the same correction. If every line is off by the same amount, enter that same difference at both sync points.

## What the corrected file keeps

The output keeps the original subtitle text. WebVTT cue settings, styles and regions carry over, and inline timing moves with its cue. Parts that would play before 00:00 are trimmed. Two sync points correct steady drift in the same edit. If you need to open another subtitle format or encoding first, use the related **Subtitle Converter**. The tool reads UTF-8 and UTF-16 with a byte-order mark and writes UTF-8.
