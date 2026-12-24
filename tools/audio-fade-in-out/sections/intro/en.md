## How to fade audio in or out

Choose a recording and set the fade times in seconds. Use 0 for either end you want to keep unchanged. Apply the fades, compare the two players and download the WAV. Your file stays on your device.

For example, for a 20-second voice clip, enter 0.5 for the fade in and 2 for the fade out. The sound reaches its original level after half a second and starts to fade at 18 seconds. The clip still lasts 20 seconds.

## What happens to the volume?

A fade in raises the signal from silence to the original level. A fade out lowers it to silence. The line shows the gain over time. Each ramp changes amplitude linearly, so halfway through a fade the signal has half its original amplitude. Both stereo channels follow the same curve.

The two fades can meet but cannot overlap. To blend two different recordings with a crossfade, use the [audio trimmer and merger](../audio-trimmer-merger/).

## File formats and quality

The tool accepts mono or stereo files up to 5 minutes and 64 MiB. Support for MP3, WAV, M4A, FLAC and Ogg depends on your browser. The download is a 48 kHz, 16-bit PCM WAV. It may be larger than the source. Use the [audio converter](../audio-converter/) if you need a compressed format.
