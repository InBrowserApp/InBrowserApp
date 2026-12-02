## How to merge bilingual subtitles

1. Choose the two subtitle files for the same video. Either slot accepts SRT or WebVTT.
2. Put the language you want to read first in **Top subtitles**. Choose **Swap subtitle order** if you prefer the other language above it.
3. Review the bilingual preview and select **Download SRT**. The two subtitle files and the merged result stay on your device.

## How overlapping subtitles are combined

The tool uses subtitle times to decide which text appears together. If one cue runs from 2 to 6 seconds and the other runs from 4 to 8 seconds, both languages appear from 4 to 6 seconds. The first cue appears by itself from 2 to 4 seconds, and the other appears by itself from 6 to 8 seconds. This also works when one longer cue spans several shorter cues in the other language.

## Prepare the files for a readable result

Use subtitle files for the same cut of the video and synchronize them before merging. The SRT keeps the text and basic bold, italics, and underline. WebVTT positions, stylesheets, and cue names stay in the source file. The tool reads UTF-8 or UTF-16 with a byte-order mark and writes UTF-8. To open a legacy encoding or convert another text subtitle format, use the related **Subtitle Converter**.
