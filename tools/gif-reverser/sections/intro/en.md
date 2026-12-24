## How to reverse an animated GIF

Choose or drop an animated GIF. The reversed file is prepared in your browser. Select **Play** to check the motion and **Download GIF** to save it. The preview starts paused. Change the playback mode to create a new version from the original.

Reversing changes the order of the frames. The picture keeps its orientation, so text remains readable. For example, a splash appears to flow back into a glass.

## Reverse or make a boomerang loop?

- **Reverse** turns frames `A B C D` into `D C B A` and keeps the original loop count. A GIF that plays once will still play once.
- **Forward and back** creates `A B C D C B` and loops continuously. Skipping duplicate endpoints avoids extra pauses. With only two frames, the loop simply alternates between them.

Each frame keeps its stored delay. Some viewers slow down very short delays. Use the [GIF Speed Changer](/tools/gif-speed-changer/) to adjust the pace.

## Image quality and file limits

The tool assembles each complete frame before changing the order, including areas carried over from earlier frames. Dimensions stay the same. Re-encoding can shift colors or increase file size, especially when the original only stores changes between frames.

The browser holds the frames in memory. Use an animated GIF up to 25 MB, 500 frames, 4,096 pixels per side and 20 million pixels in total. For example, 400 × 250 pixels × 100 frames is 10 million pixels. Try the [GIF Resizer](/tools/gif-resizer/) for a larger animation or [Reverse Video](/tools/video-reverser/) for an MP4.
