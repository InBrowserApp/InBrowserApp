## Open a video and styled subtitles

Choose a video and a matching `.ass` or `.ssa` file, or drop them into the viewer. The video uses your browser's built-in playback, so supported formats and codecs depend on your browser. **Try an example** opens a short excerpt from the Big Buck Bunny trailer with a sample subtitle track. Your own files stay in your browser.

## Check timing, positioning, and effects

Play the video or seek on the timeline to see the subtitles at a specific moment. The preview uses libass to render Advanced SubStation Alpha and SubStation Alpha styles, including alignment, position, outline, shadow, movement, and fades. Check the lettering on both bright and dark parts of the shot. [ASS format guide](https://github.com/libass/libass/wiki/ASS-File-Format-Guide)

## Match the fonts used in the subtitle file

Choose **Add fonts** to open local `.ttf`, `.otf`, `.woff`, or `.woff2` files used by the subtitles. The renderer can also use fonts embedded in the subtitle file. When the requested font is unavailable, it uses a fallback, which can change line breaks and placement. If older subtitles display garbled characters, change **Subtitle encoding** to match the original file. [JASSUB font behavior](https://github.com/ThaUnknown/jassub#understanding-font-management)
