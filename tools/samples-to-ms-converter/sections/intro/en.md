## How many milliseconds is one audio sample?

At 48 kHz, one sample lasts about 0.020833 ms. At 44.1 kHz, it lasts about 0.022676 ms. Use your project's sample rate in hertz, such as `48000`. For stereo, count sample frames. The left and right samples at the same instant count as one frame.

To convert samples to milliseconds, multiply the sample count by 1,000 and divide by the sample rate. If a plug-in reports a delay of 480 samples at 48 kHz, the delay is `480 × 1000 / 48000 = 10 ms`. Check whether your audio software already compensates for that delay before moving a clip.

## Convert milliseconds to samples

Multiply the time in milliseconds by the sample rate and divide by 1,000. For a 5 ms edit at 44.1 kHz, the result is `5 × 44100 / 1000 = 220.5` samples. An editor that moves clips in whole samples needs a rounded value. The converter rounds halfway cases up to 221 samples here, which gives about 5.011338 ms.

For a tempo-based delay, use the [BPM to milliseconds calculator](/tools/bpm-to-ms-calculator/) first, then enter that duration here.

## How much latency does an audio buffer add?

A 256-sample buffer at 48 kHz holds about 5.333 ms of audio. Halving the buffer size halves that time and gives the computer less time to process each block. If you hear clicks or dropouts, try a larger buffer.

The table shows one buffer. Recording and monitoring can involve input and output buffers, converters, drivers and plug-ins. To find actual round-trip latency, measure a loopback recording. For recording space, use the [audio file size calculator](/tools/audio-file-size-calculator/).
