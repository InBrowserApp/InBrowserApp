## Finn frekvensen til en tone

Skriv inn et tonenavn, en frekvens i hertz eller et MIDI-notenummer. De to andre feltene oppdateres mens du skriver. Bruk bokstavene A til G etterfulgt av et oktavnummer. For en svart pianotangent kan du skrive inn enten kryss eller b. For eksempel har `F#4` og `Gb4` samme tonehøyde i likesvevende stemming.

I internasjonal notasjon skriver du `B` for tonen H og `Bb` for senket H.

Med A4 satt til 440 Hz er midtre C `C4`, MIDI-note 60, ved omtrent 261,626 Hz. Noen musikkprogrammer kaller midtre C for C3 eller C5. Bruk MIDI-nummer 60 for å sammenligne samme tangent på tvers av programmer.

## Hva betyr forskjellen i cent?

Skriv inn 445 Hz med A4 på 440 Hz. Nærmeste tone er A4, og inngangsverdien er omtrent 19,56 cent høyere. En negativ verdi betyr at inngangsverdien er lavere enn tonen. En halvtone består av 100 cent.

Still A4-referansen etter instrumentet eller økten, fra 400 til 480 Hz. Verdien du sist endret, forblir fast mens de andre justeres. Bruk den [kromatiske stemmeren](/no/tools/chromatic-tuner/) for å måle lyd med mikrofon.

## Slik konverteres MIDI-numre til hertz

I tolvtoners likesvevende stemming dobles frekvensen når du går opp 12 halvtoner. For MIDI-nummer n er frekvensen i hertz `A4 × 2^((n − 69) / 12)`, der A4 er referansefrekvensen. MIDI 69 er A4 og MIDI 81 er A5.

For en frekvens f er den omvendte beregningen `69 + 12 × log₂(f / A4)`. Nærmeste heltall gir tonen. Den resterende delen av en halvtone multiplisert med 100 gir forskjellen i cent med fortegn. Kalkulatoren godtar tonehøyder med nærmeste MIDI-nummer fra 0 til 127, fra C−1 til G9.
