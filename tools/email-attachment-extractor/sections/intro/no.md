## Trekk ut vedlegg fra lagret e-post

Åpne en EML-, EMLX- eller MSG-e-post for å se de innebygde filene. Last ned et enkelt vedlegg eller velg flere filer og opprett en ZIP-fil. Alt blir i nettleseren din; ingenting lastes opp, og det hentes ikke eksternt innhold.

## Velg filene du trenger

Vanlige vedlegg, innebygde meldingsressurser og vedlagte e-poster har ulike etiketter. Innebygde meldingsressurser er ikke valgt som standard, men du kan ta dem med. Tomme vedlegg forblir gyldige, tomme filer. Justerte nedlastingsnavn unngår utrygge navn og navnekollisjoner, mens opprinnelige navn forblir synlige.

Vedlagte RFC 822-e-poster lastes ned som EML-filer. Vedlagte Outlook-meldinger lagres som selvstendige MSG-filer. Vedlegg lastes ned som filer; innholdet forhåndsvises eller kjøres ikke av dette verktøyet.

## Eksporter vedlegg fra et MBOX-arkiv

Åpne en `.mbox`-fil fra Gmail (Google Takeout), Thunderbird eller Apple Mail. Hvis nedlastingen er en ZIP-fil, pakker du ut MBOX-filen først. Verktøyet leser hele postkassen og lagrer vedleggene for hver melding i en egen mappe i ZIP-filen. Mappenavnene inneholder meldingens plassering i postkassen og emnet, slik at filer med samme navn holdes atskilt når de kommer fra ulike meldinger.

ZIP-filen inneholder vanlige vedlegg og vedlagte e-poster. Innebygde meldingsressurser som signaturbilder blir i den opprinnelige meldingen. Resultatet viser hvor mange meldinger som ble hoppet over fordi de ikke kunne leses i sin helhet. Åpne arkivet i [MBOX-viseren](../mbox-viewer/) hvis du vil sjekke enkeltmeldinger først.

## Støttede e-poster og begrensninger

Bruk en fullstendig, ukryptert e-post med innebygde vedlegg. Separate Apple Mail-ressurser, eksternt lenkede filer, ufullstendige meldinger og uleselige vedlegg kan ikke trekkes ut. En uleselig meldingstekst hindrer ikke uttrekk når vedleggene kan leses. Avsenderens identitet, levering og digitale signaturer kontrolleres ikke.

Nettleserens minne og støttede formater avgjør hva som kan behandles; det er ingen fast grense for filstørrelse eller antall vedlegg. Bruk [E-postviser](/tools/email-viewer/) for å lese meldingen. Bruk [E-post til HTML / tekst-konverterer](/tools/email-content-export/) hvis du heller vil lagre meldingsteksten.
