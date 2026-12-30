## Eksporter en postkasse til et regneark

Velg én MBOX-fil for å lage en søkbar oversikt over e-posten. Forhåndsvisningen viser opptil ti meldinger. Last ned CSV-filen for å filtrere hele postkassen etter avsender eller finne svar med et bestemt emne. Hver melding får en egen rad i filens rekkefølge, også i samme samtale.

- **Gmail** Pakk ut arkivet fra Google Takeout og velg en `.mbox`-fil i mappen Mail.
- **Thunderbird** For en MBOX-mappe velger du filen som for eksempel heter `Inbox`. Den tilhørende filen `Inbox.msf` er bare en indeks.
- **Apple Mail** Åpne den eksporterte `.mbox`-mappen og velg filen som heter `mbox`.

## Hva inneholder CSV-filen?

De fem kolonnenavnene er like på alle språk. `Date` beholder datoteksten og tidssonen fra meldingshodet. `From` og `To` inneholder navn og adresser. `Subject` viser det dekodede emnet, og `Message-ID` kan hjelpe deg å finne kopier av samme e-post. Manglende verdier står tomme. To mottakere av samme melding står i én celle.

Importer filen som UTF-8 med komma som skilletegn. Velg tekstformat for å bevare datoene slik de er skrevet. En apostrof foran beskytter tekst som kan tolkes som en formel. CSV-filen kan fortsatt røpe private adresser og emner.

Sammenlign antallet med enkeltmeldingene i e-postprogrammet. Skadde skillelinjer kan føre til at meldinger mangler. Verktøyet leser opptil 64 KiB med meldingshoder per melding.

Meldingstekst og vedlegg tas ikke med. Les hele meldingen i [MBOX-visningen](../mbox-viewer/). For enkeltfiler i EML-, EMLX- eller MSG-format bruker du [e-post til CSV](../email-to-csv-converter/).
