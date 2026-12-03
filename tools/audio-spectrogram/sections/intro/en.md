## How to create an audio spectrogram

Choose or drop a WAV, MP3, M4A, FLAC, or OGG file, or try the example to see what a low hum, rising whistle, and short burst of noise look like. The browser decodes and analyzes the file on your device. Format support depends on your browser.

Point to or tap the heat map to read the time, frequency in hertz (Hz), and level in decibels relative to digital full scale (dBFS). Click or tap a spot to move the audio player to that time, then press play to hear the original recording there. You can also focus the plot, move with the arrow keys, and press Enter to seek.

## How to read a spectrogram

Time runs from left to right, and frequency rises from bottom to top. The logarithmic frequency scale gives bass and midrange more space, so a narrow band near 50 or 60 Hz is easier to spot. Brighter colors show stronger frequencies. Use the color scale to compare levels at different times.

A steady hum often appears as a thin horizontal line. A rising whistle leaves an upward trace, while a click can show up as a short vertical stripe across many frequencies. Look at pauses between words or notes to see where background hiss spreads across a wide band.

## What the frequency and level readings mean

The plot uses an FFT on short, overlapping windows and covers 20 Hz to 24 kHz. It combines audio channels by power to preserve sounds that are out of phase in stereo. When a plot cell spans more than one frequency bin or time window, it shows the strongest level in that cell. The readings describe local frequency content in dBFS, so use them to locate sounds within a recording.

For an overview of which frequencies dominate the whole file, open Audio Spectrum Analyzer from the related tools. Use the spectrogram when you need to know when a frequency appears or how it changes.
