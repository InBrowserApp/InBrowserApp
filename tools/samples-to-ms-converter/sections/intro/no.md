## Hvor mange millisekunder varer én lydsampling?

Ved 48 kHz varer én sampling omtrent 0,020833 ms. Ved 44,1 kHz varer den omtrent 0,022676 ms. Bruk prosjektets samplingsfrekvens i hertz, for eksempel `48000`. For stereo teller du samplingsrammer. Venstre og høyre sampling på samme tidspunkt teller som én ramme.

For å konvertere samplinger til millisekunder multipliserer du antallet med 1 000 og deler på frekvensen. Hvis et programtillegg oppgir 480 samplinger forsinkelse ved 48 kHz, er forsinkelsen `480 × 1000 / 48000 = 10 ms`. Sjekk om lydprogrammet allerede kompenserer før du flytter et klipp.

## Konverter millisekunder til samplinger

Multipliser tiden i millisekunder med samplingsfrekvensen og del på 1 000. For en redigering på 5 ms ved 44,1 kHz er resultatet `5 × 44100 / 1000 = 220.5` samplinger. Et redigeringsprogram som flytter klipp i hele samplinger trenger en avrundet verdi. Konvertereren runder her halvveis opp til 221 samplinger, omtrent 5,011338 ms.

For en tempobasert forsinkelse bruker du først [BPM til millisekunder-kalkulatoren](/no/tools/bpm-to-ms-calculator/) og oppgir deretter varigheten her.

## Hvor mye latenstid gir en lydbuffer?

En buffer på 256 samplinger ved 48 kHz inneholder omtrent 5,333 ms lyd. Halvering av bufferstørrelsen halverer tiden og gir datamaskinen mindre tid til å behandle hver blokk. Prøv en større buffer hvis du hører klikk eller avbrudd.

Tabellen viser én buffer. Opptak og monitorering kan involvere inn- og utbuffere, omformere, drivere og programtillegg. Mål et loopback-opptak for faktisk rundturstid. For lagringsplass bruker du [lydfilstørrelseskalkulatoren](/no/tools/audio-file-size-calculator/).
