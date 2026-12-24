## How to play a video backwards

Choose or drop a short MP4, MOV, WebM or MKV file. The first preview plays the original clip. Leave the audio option off for a silent video or select **Reverse audio too** to play the main soundtrack backwards. Choose **Reverse video**, check the result and download the MP4.

Reversing changes the order of the frames. It does not mirror the picture. For example, a ball falling into water appears to jump out of it. For a forward-and-back loop, use [Merge Videos](/tools/video-merger/) to join the original and the reversed clip.

## Why is there a 15-second limit?

Your browser holds decoded frames in memory to read them in reverse order. Choose a file up to 100 MiB and 15 seconds long. For a longer recording, isolate the action with the [Video Trimmer](/tools/video-trimmer/) first. If your device runs low on memory, try a shorter clip.

## Output quality and sound

The tool re-encodes the video as H.264 at 24 frames per second and scales the longer edge down to 960 pixels if necessary. The duration can vary slightly with frame timing. With audio enabled, the main audio track is reversed and saved as AAC. Clips without audio stay silent. Extra tracks and subtitles are omitted.

Processing happens on your device. The browser loads the processing engine on first use. File extensions alone do not guarantee codec support. If the browser cannot preview the original, you can still try exporting.
