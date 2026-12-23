## How to speed up or slow down a GIF

Open an animated GIF or try the bouncing ball. Choose a speed or move the slider. Select **Play** to preview the result. Changing speed stops the preview so you can start again from the first frame. At 1× you can check the original. Download the new GIF when the timing feels right.

Use 0.5× to give viewers more time to read a screen recording. A three-second animation will take about six seconds. At 2× it will take about 1.5 seconds. The displayed times cover one pass, regardless of how many times the GIF repeats.

## Why can the duration differ from the target?

GIF stores delays in hundredths of a second. The tool divides each frame delay by the speed, then rounds to the nearest 10 ms. At 2×, a 120 ms frame becomes 60 ms and a 250 ms pause becomes 130 ms. This keeps longer pauses without forcing every frame to the same duration.

Many browsers play frames with missing delays or delays below 20 ms for about 100 ms. This tool uses that estimate for those frames. Adjusted delays stay between 20 ms and 655.35 seconds. A GIF already at 20 ms per frame cannot play faster here. Actual playback can vary by viewer.

## What stays in the file?

The tool changes timing without re-encoding the images. The frame order, dimensions, colors, transparency, loop settings and embedded metadata stay intact. File size usually changes little. To reduce it, use the [GIF compressor](/tools/gif-compressor/) or [resize the GIF](/tools/gif-resizer/).

Processing runs in this browser. Choose an animated GIF up to 25 MB and 500 frames. Each side can be up to 4096 pixels. Width times height times frame count must not exceed 100 million pixels.
