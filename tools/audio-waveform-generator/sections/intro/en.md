## Turn an audio clip into a waveform image

Choose a recording or try the example chime. Pick **Solid** for a detailed outline or **Bars** for a simpler graphic at small sizes. Set the image dimensions and waveform color. Leave the background transparent to place the wave over a photo, or turn off transparency and choose a background color.

For example, record a short greeting with the [Audio Recorder](/tools/audio-recorder/). Remove long pauses at the beginning and end with the [Audio Trimmer](/tools/audio-trimmer-merger/) so the greeting fills the image. Export a wide PNG for a slide or a scalable SVG for a printed card.

## What does the waveform show?

Time runs from left to right. Each interval uses the largest absolute sample value from either channel. The tallest peak sets the scale for the whole image. The shape is mirrored around the center line, so the two halves show the same peaks. A quiet recording can look as tall as a loud one.

The example chime produces three groups of peaks that taper off. A brief click can also make a tall peak. To see which frequencies are present, use the [Audio Spectrogram](/tools/audio-spectrogram/).

## PNG or SVG?

PNG has a fixed pixel size and works in most editors. SVG keeps the shapes sharp when enlarged. The checkerboard only indicates transparency in the preview. Neither file contains playable audio.

Processing happens in your browser. Use a mono or stereo file up to 5 minutes and 64 MiB. Format support depends on your browser. If a recording will not open, try converting it to WAV with the [Audio Converter](/tools/audio-converter/).
