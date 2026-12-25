## Hvor mye plass tar én time med lyd?

Én time PCM i stereo med 48 kHz og 24 bit bruker **1036,8 MB** lyddata. Med en samlet bithastighet på 128 kbps bruker én time MP3 omtrent **57,6 MB**. For å planlegge et opptak velger du **Opptakstid** og oppgir ledig plass på opptakeren eller minnekortet.

## Slik beregner du størrelsen på en WAV-fil

For ukomprimert PCM multipliserer du antall samplinger per sekund med antall lagrede biter per sampling og antall kanaler. Multipliser med varigheten i sekunder og del på åtte for å konvertere biter til byte.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` byte

Tell alle kanalene du tar opp. Fire monomikrofoner og en separat stereomiks gir seks kanaler. Hvis opptakeren lagrer 24 gyldige biter i en 32-bits beholder, velger du 32. Har du allerede en eksempelfil, kan du kontrollere kodingen med [visningen for medieinformasjon](/no/tools/media-info-viewer/).

## Hvor lenge kan jeg ta opp?

Del tilgjengelige byte på byte per sekund. En desimal GB er 1000 MB, mens en GiB er 1024 MiB. Én MiB inneholder 1048576 byte. Ved 128 kbps gir 1 GB plass til omtrent **17 timer og 21 minutter**, før ekstra data. Kontroller opptakerens grenser for filstørrelse og opptaksøkt, og sett av plass til metadata.

For MP3, AAC eller Opus bruker du samlet bithastighet for alle kanalene. Med variabel bithastighet avhenger gjennomsnittet av lyden. FLAC varierer også med innholdet. Bruk gjennomsnittet fra et lignende opptak for å anslå størrelsen.
