## Create a digital timing diagram

Choose **Add signal** to add a row. Enter a short name and type a waveform. Each character represents one equally spaced time slot. Put signals on separate rows to compare when they change along the common axis.

Use **Load example** to see clock, data, and handshake signals together. Change any name or waveform and watch the live preview. Use **Undo** to restore the previous set of signals after removing a row or loading the example.

## Read and edit the waveform states

- `0` means logic low, and `1` means logic high.
- `x` marks an unknown state. The diagram shows it as a shaded region.
- `z` marks high impedance. The diagram shows it as a dashed line.
- `.` continues the previous state for one time slot. A leading period starts in the unknown state. Spaces can separate parts of a waveform for readability.

In the example, `DATA` uses `x.0.1...z.`. It starts unknown for two slots, stays low for two slots, stays high for four slots, and ends in high impedance for two slots. Compare these changes with `CLK`, which alternates between low and high every slot. Edit one character to see how moving a transition changes the timing diagram.

## Export a timing diagram for documentation

Choose **Download SVG** to save a vector diagram for a document, slide, or design note. Choose **Download WaveJSON** to save the signal names and state strings as JSON for use in WaveDrom. Both exports include signals with valid, nonempty waveforms and use the same time slots shown in the preview.
