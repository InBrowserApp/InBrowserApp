## How to make an audio file louder or quieter

Choose a recording or try the example. Move the slider or choose a gain in decibels, then apply the change. Compare both versions at the same playback volume before downloading. Start with your speakers or headphones at a low level.

For a quiet voice note, try **+6 dB**. To bring background music down under speech, try **−6 dB**. These changes roughly double or halve the signal amplitude, not the perceived loudness. The same gain applies to both stereo channels and to any background noise.

## Why was the boost limited?

The tool checks the highest absolute sample across both channels. If the peak is at −3 dBFS and you ask for +6 dB, only **+3 dB** can be applied before reaching digital full scale. This prevents sample clipping. It does not repair existing distortion or measure peaks between samples.

For consistent perceived loudness across recordings, use the [audio loudness normalizer](/tools/audio-loudness-normalizer/). To adjust bass or treble separately, use the [audio equalizer](/tools/audio-equalizer/).

## Which formats can I use?

Common inputs include MP3, WAV, FLAC, M4A and OGG, depending on your browser. Processing stays on your device. The download is a 16-bit WAV at 48 kHz with the original mono or stereo layout. It can be larger than a compressed source. For longer recordings, [trim the audio](/tools/audio-trimmer-merger/) to five minutes or less first.
