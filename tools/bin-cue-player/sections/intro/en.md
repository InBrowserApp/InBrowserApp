## How to play a BIN/CUE CD image

1. Select or drop the `.cue` sheet and the matching `.bin` files. If the disc was split into several BIN files, select them together. You can add any missing files when prompted.
2. Choose a track from the list to play it, or press Play in the audio controls to start with the first track. Use the timeline to jump to a point in the track.
3. Use **Open another disc** to switch images.

## What are BIN and CUE files?

The CUE sheet tells the player which file holds each track and where the track starts. The BIN files hold the actual disc sectors. For example, if the sheet names `Album (Track 02).bin`, select that file alongside the sheet. When the CUE includes titles and performers, the player shows them in the track list. Otherwise it uses the original track numbers.

## Which disc images work?

The player supports audio CD images stored as one BIN file or split across several BIN files. On mixed-mode CDs, such as classic PC games with CD audio soundtracks, the player lists the audio tracks and skips the data tracks. CUE sheets that refer to compressed music files are outside this tool's scope. The CUE sheet must declare the audio files as `BINARY` (little-endian PCM).

A standard ISO image usually holds a data track. To browse files inside one, use the ISO Viewer. For files in the data track of a BIN/CUE disc, use the BIN/CUE Viewer. Both tools are listed under Related Tools.

## Does the player upload my music?

Playback takes place on your device. The player reads the CUE sheet and uses just the selected track's audio data for playback, so opening a large BIN file does not require loading the whole disc into memory.
