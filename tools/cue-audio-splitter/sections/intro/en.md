## How to split a FLAC or WAV album with a CUE sheet

1. Choose or drop the whole album and its matching `.cue` file. You can add both together or one at a time.
2. Check the titles, start times, and lengths in the track list. If the times look wrong, replace the CUE sheet with the one that came with the album.
3. Select **Split into tracks**. Download any track on its own or use **Download all as ZIP** to save the complete set.

FLAC albums produce FLAC tracks, and PCM WAV albums produce WAV tracks. The splitter supports 16-bit and 24-bit audio and preserves the samples, sample rate, and channels. Filenames include the track number and title, and the output tags carry the available title, artist, album, and track number. The files are processed on your device.

## How the CUE sheet sets track boundaries

A CUE sheet is a text file that lists the tracks inside a single recording. Each `INDEX 01` gives a track's start in minutes, seconds, and CD frames. For example, `03:12:37` means 3 minutes, 12 seconds, and 37/75 of a second. The splitter uses these positions to cut at the corresponding audio samples.

Audio between an `INDEX 00` pregap and the next `INDEX 01` stays with the preceding track. Any audio before the first track start stays with track 1, so the full recording is included. If a sheet names several files, use a CUE sheet for the individual album file you want to split.

## Why do some song titles look garbled?

Older CUE sheets may use a regional text encoding. If the CUE text encoding selector appears, choose the encoding that displays the titles correctly before splitting. You can also save the CUE sheet as UTF-8 in a text editor and open it again.
