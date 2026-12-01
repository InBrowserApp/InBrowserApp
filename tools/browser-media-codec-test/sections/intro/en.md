## Check playback and recording in this browser

Open **Video** or **Audio** to compare common media formats. Each row shows the exact MIME type used for the checks. **Playback** asks the browser’s HTML media player if it can play that combination. **Recording** asks the browser’s MediaRecorder whether it supports the same combination as an output format. The test checks the browser on this device without loading a video, opening a file, or requesting camera or microphone access.

For example, a browser may play MP3 audio and record to WebM with Opus. If you are choosing a format for a web recording feature, compare the **Recording** column across the browsers you need to support. To troubleshoot a file that will not open, start with **Playback**.

## Check a specific container and codec

A container such as MP4 or WebM can hold different video and audio tracks. The optional `codecs` parameter describes those tracks more precisely than the file extension. To check a WebM with VP9 video and Opus audio, enter `video/webm; codecs="vp9,opus"` under **Check a MIME type** and select **Check**. To identify the tracks in an existing file, use the [Media Info Viewer](../media-info-viewer/).

## Interpret the results

- **Probably supported** means the browser expects to play the specified type. **Uncertain** means it would need more information, often about the tracks or codec profile.
- **Supported** in the **Recording** column means MediaRecorder reports it can produce the specified format. **Unavailable** means the browser does not expose the recording check.
- **Unsupported** means the browser reports no support for the requested MIME type in that column. Check the spelling and the codec list when you enter a custom type.

A browser report applies to the type shown. The recording check can recognize a codec without checking all details of its profile or level. The exact codec profile, resolution, bit depth, operating system, and available hardware can affect a real file or recording. If a file with a supported type fails, inspect its tracks and try playback on the target browser and device.
