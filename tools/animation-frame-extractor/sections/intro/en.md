## Extract frames from GIF, APNG, or animated WebP

Open an animation and use the frame number or arrow buttons to inspect individual images. The preview shows the complete frame as it appears during playback, including the parts carried over from earlier frames. Download the selected frame as a PNG with its original canvas dimensions and transparency.

## Save all frames and their timing

Choose **Download all frames as ZIP** to save a sequence of numbered PNG files. The ZIP includes `timing.csv` with each PNG filename and the frame duration stored in the animation, in milliseconds. Some viewers play very short frames for longer than the stored duration. For example, 100 ms is one tenth of a second. Use the timing data if you need to recreate an animation with variable frame durations.

## What does the extractor do with the animation?

Some formats store only the part of the image that changes between frames. The extractor applies those changes to rebuild the full frame. An APNG may also contain a separate still image for older viewers. The ZIP contains the animation frames in playback order. Your files are processed locally in your browser.
