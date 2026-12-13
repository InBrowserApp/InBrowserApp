## How to extract subtitles from an MP4

Choose a local MP4, M4V or MOV file. The first supported subtitle track opens automatically. If the video has several tracks, use the track menu to switch languages. A track number helps distinguish subtitles with the same language or no language label.

Check the words and timestamps in the preview. Choose **SRT** for most video players and editors, or **WebVTT** for an HTML video player. Copy the text or download a UTF-8 file. Switching the output format keeps the same track selected. The video stays on your device and is unchanged.

## Why are there no subtitle tracks?

This tool reads selectable MPEG-4 Timed Text subtitles (tx3g, also called mov_text) encoded in UTF-8. A track needs valid start and end times for its captions to play. Try turning captions off in your player. If the words stay on screen, they may be burned into the picture. A player can also load subtitles from a separate file or a streaming service. Those captions are outside the MP4.

Image subtitles, protected tracks and other unsupported formats cannot be extracted here. To create new captions from speech, try the [video subtitle generator](../video-subtitle-generator/). For Matroska videos, use the [MKV track extractor](../mkv-track-extractor/).

## Reuse the extracted subtitles

Keep the subtitle file beside the video and give both the same base name for players that load sidecar files automatically. For example, pair `lesson.mp4` with `lesson.srt`. Fonts, colors and on-screen positions may change during conversion.

Use the [subtitle converter](../subtitle-converter/) to get a plain-text transcript or another subtitle format. To make the captions permanently visible, [burn the subtitles into a video](../burn-subtitles-into-video/).
