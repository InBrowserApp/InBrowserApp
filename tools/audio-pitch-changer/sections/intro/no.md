## Endre tonearten i en sang

Velg et akkompagnement eller prøv klangen med tre toner. Angi **Endring i tonehøyde (halvtoner)** og velg **Endre tonehøyde**. Bruk de to spillerne til å sammenligne originalen og det endrede opptaket. Hvis de høyeste tonene er vanskelige å synge, start med −2 for å senke sangen én heltone.

Hvert steg er én halvtone. Fra C til D er det +2, og fra C ned til H er det −1. En endring på +12 hever hver tone én oktav. Referansetonen viser hvordan en tone på 440 Hz endres med den valgte innstillingen. Den måler ikke tonearten i filen.

## Forblir tempoet det samme?

Verktøyet skalerer frekvenser med `2^(n/12)`, der `n` er endringen i halvtoner. Ved −12 blir en tone på 440 Hz til 220 Hz. Verktøyet kompenserer for hastighetsendringen ved å strekke eller komprimere lyden i tid. Takten beholder omtrent det opprinnelige tempoet, og varigheten kan variere litt.

Effekten gjelder hele miksen, inkludert vokal og trommer. Store endringer kan endre stemmens karakter eller gjøre skarpe anslag mindre tydelige. For langsommere øving med opprinnelig tonehøyde, bruk [lydhastighetsverktøyet](/no/tools/audio-speed-changer/).

## Hva kan jeg laste ned?

Nettleseren behandler det første lydsporet lokalt og eksporterer en 48 kHz, 16-bits PCM WAV med opptil to kanaler. Resultatet er begrenset til 10 minutter. For en lengre sang kan du først [klippe ut delen du trenger](/no/tools/audio-trimmer-merger/). For en MIDI-fil kan du bruke [MIDI-transponering](/no/tools/midi-transposer/) til å endre notene direkte.
