## How to trim subtitles to a video clip

If you cut a short excerpt from a longer recording, the original subtitle file still uses the full recording’s timeline. Choose the SRT or WebVTT file, then enter the same start and end times you used in your video editor. Use the end position on the original timeline, not the length of the clip. Leave the end blank to keep everything after the start.

Check the new timestamps and download the file. For players that find subtitles by name, put the video and subtitle files in the same folder with matching names, such as `demo.mp4` and `demo.srt`.

## What happens at the cut points?

For a clip from **01:30 to 02:00**, a caption at 01:32–01:35 appears at 00:02–00:05. The two seconds of silence at the start are preserved. Times also accept seconds and up to three decimal places, so 90.5 and 01:30.500 mark the same instant.

A caption from 01:29 to 01:31 is kept from 00:00 to 00:01. Captions ending exactly at 01:30 or starting exactly at 02:00 are excluded. The tool keeps the entire text of a caption that crosses a cut. Check those words against the audio.

## File formats and timing

The download uses UTF-8 and the original subtitle format. SRT entries are renumbered from 1. Standalone WebVTT files keep cue identifiers and positioning. Streaming segments with an X-TIMESTAMP-MAP need a standalone timeline first.

Use the [Video Trimmer](/tools/video-trimmer/) to cut the video itself. If captions gradually fall out of sync during playback, use [Subtitle Timing Sync](/tools/subtitle-drift-fixer/) to correct the drift.
