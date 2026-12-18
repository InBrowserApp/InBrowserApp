## How to change the key of a song

Choose a backing track or try the three-note chime. Set **Pitch shift (semitones)** and select **Change pitch**. Use the two players to compare the original and shifted recordings. If the highest notes are hard to sing, start with −2 to lower the song by a whole tone.

Each step is one semitone. Moving from C to D takes +2, and moving from C down to B takes −1. A change of +12 raises every note by one octave. The reference tone shows how a 440 Hz note would change at the selected setting. It does not measure the key of your file.

## Will the tempo stay the same?

The pitch changer scales frequencies by `2^(n/12)`, where `n` is the shift in semitones. At −12, a 440 Hz tone becomes 220 Hz. The tool compensates for the speed change by stretching or compressing the audio in time. The beat stays at approximately the original tempo, and the duration can vary slightly.

The effect applies to the whole mix, including vocals and drums. Large shifts can change the character of a voice or blur sharp attacks. For slower practice at the original pitch, use the [audio speed changer](/tools/audio-speed-changer/).

## What can I download?

The browser processes the first audio track locally and exports a 48 kHz, 16-bit PCM WAV with up to two channels. Output is limited to 10 minutes. For a longer song, [trim the section you need](/tools/audio-trimmer-merger/) first. If you have a MIDI file, use the [MIDI transposer](/tools/midi-transposer/) to change the notes directly.
