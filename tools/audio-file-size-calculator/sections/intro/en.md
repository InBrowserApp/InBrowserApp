## How much space does one hour of audio take?

One hour of stereo PCM at 48 kHz and 24 bits uses **1036.8 MB** of audio data. At a total bitrate of 128 kbps, an hour of MP3 audio uses about **57.6 MB**. To plan a session, select **Recording time** and enter the free space on your recorder or memory card.

## How to calculate WAV file size

For uncompressed PCM, multiply samples per second by the stored bits per sample and the number of channels. Multiply by the duration in seconds and divide by eight to convert bits to bytes.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` bytes

Count every channel you record. Four mono microphones plus a separate stereo mix make six channels. If the recorder stores 24 valid bits in a 32-bit container, choose 32. Check the encoding with the [media information viewer](/tools/media-info-viewer/) if you already have a sample file.

## How long can I record?

Divide available bytes by bytes per second. A decimal GB is 1000 MB, while a GiB is 1024 MiB. One MiB contains 1048576 bytes. At 128 kbps, 1 GB holds about **17 hours and 21 minutes** before overhead. Check the recorder’s file size and session limits, and leave space for metadata.

For MP3, AAC or Opus, use the total bitrate across all channels. With variable bitrate, the average depends on the audio. FLAC also varies with content. Use an average from a similar recording to estimate its size.
