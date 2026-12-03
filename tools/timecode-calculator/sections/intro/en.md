## How to convert frames to SMPTE timecode

Choose the frame rate and counting mode from your editing sequence. Under **Frames to timecode**, enter a frame count and copy the resulting timecode into a shot log, subtitle cue sheet or timeline marker. Use **Timecode to frames** to find the frame at a timecode position. You can paste the four timecode fields with separators or enter all eight digits together.

The calculator counts from frame 0 at the start of the timecode day. Results cover one 24-hour cycle. If your timeline starts at `01:00:00:00`, use **Timecode to frames** for both the start and the target, then subtract the start frame count to get the offset into the sequence. At 25 fps, for example, `01:00:10:00` is 250 frames after `01:00:00:00`.

## Drop-frame vs. non-drop-frame at 29.97 fps

SMPTE timecode labels a frame as hours, minutes, seconds and frames. Non-drop-frame (NDF) counts every label and uses a colon before the frame field (`HH:MM:SS:FF`). At 29.97 fps that numbering uses a 30-frame timebase, so the reading gradually falls behind elapsed playback time.

Drop-frame (DF) keeps the label closer to the playback clock. At 29.97 fps it skips labels `;00` and `;01` at the start of each minute, except minutes 00, 10, 20, 30, 40 and 50. At 59.94 fps it skips `;00` through `;03` at the same boundaries. All video frames are kept. A semicolon before the frame field (`HH:MM:SS;FF`) identifies a drop-frame result. [Apple's timecode guide](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) explains the numbering rule.

## Worked examples

| Frame count | Frame rate and mode | SMPTE timecode |
| ----------: | ------------------- | -------------- |
|       1,799 | 29.97 fps DF        | `00:00:59;29`  |
|       1,800 | 29.97 fps DF        | `00:01:00;02`  |
|       1,800 | 29.97 fps NDF       | `00:01:00:00`  |
|      17,982 | 29.97 fps DF        | `00:10:00;00`  |
|       1,500 | 25 fps              | `00:01:00:00`  |

Use the rate and counting mode shown in Premiere Pro, Final Cut Pro, DaVinci Resolve or the delivery specification. At 23.976 fps the timecode uses 24 frame labels per timecode second. A subtitle timestamp such as `00:01:00.500` represents elapsed time with milliseconds, so check the time format before copying a value into a subtitle editor.
