## Find the frequency of a note

Enter a note name, a frequency in hertz or a MIDI note number. The other two fields update as you type. Use the letters A to G followed by an octave number. For a black piano key, you can enter either a sharp or a flat. For example, `F#4` and `Gb4` are the same pitch in equal temperament.

With A4 set to 440 Hz, middle C is `C4`, MIDI note 60, at about 261.626 Hz. Some music software labels middle C as C3 or C5. Use MIDI number 60 to compare the same key across programs.

## What does the difference in cents mean?

Enter 445 Hz with A4 at 440 Hz. The nearest note is A4, and the input is about 19.56 cents higher. A negative value means the input is lower than the note. There are 100 cents in one semitone.

Set the A4 reference to match your instrument or session, from 400 to 480 Hz. The value you edited most recently stays fixed while the others adjust. To measure a sound with a microphone, use the [Chromatic Tuner](/tools/chromatic-tuner/).

## How MIDI numbers convert to hertz

In twelve-tone equal temperament, moving up 12 semitones doubles the frequency. For MIDI number n, the frequency in hertz is `A4 × 2^((n − 69) / 12)`, where A4 is the reference frequency. MIDI 69 is A4 and MIDI 81 is A5.

For a frequency f, the reverse calculation is `69 + 12 × log₂(f / A4)`. The nearest whole number gives the note. The remaining fraction of a semitone multiplied by 100 gives the signed difference in cents. This calculator accepts pitches whose nearest MIDI number is 0 through 127, from C−1 to G9.
