## Play local audio files online

Choose or drop one or more audio files. Press Play to listen to the first file, or select any file in the playback queue. Use the timeline to jump to a point in the recording. When a track ends, the player moves to the next one.

Use **Add files** to extend the queue while listening. You can remove an individual file or use **Clear queue** to start again.

The playback queue shows embedded titles and artists from files such as MP3, FLAC, and M4A. The current track can show its embedded cover art. If a file has no readable title, the player uses its filename.

## Which audio formats can I play?

Common formats include MP3, WAV, FLAC, AAC, M4A, Ogg Vorbis, and Opus. The player can also open AIFF, WMA, Monkey’s Audio (APE), and WavPack (WV). Try it when you need to check a voice recording, listen to a lossless album, or open an older audio file.

A file extension tells you the container or file type. The audio inside it can use different codecs. For example, an M4A file can contain AAC or Apple Lossless (ALAC). If a file fails to play, try opening it in the Media Info Viewer to see the codec.

## Why do some files take longer to start?

When the browser can play a file directly, it opens it in the audio controls. For other supported files, the player loads a WebAssembly decoder and prepares a temporary MP3 playback copy of the selected track. Long recordings can take extra time to prepare. You can select another track while it works.

## Are my files uploaded?

The browser reads and plays files on your device. The decoder is downloaded when needed, and audio processing happens locally. The playback queue lasts for the current page session.
