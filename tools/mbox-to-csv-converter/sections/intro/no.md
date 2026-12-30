## Eksporter en postboks til et regneark

Velg én MBOX-fil for å lage en søkbar indeks over e-posten. Forhåndsvisningen viser opptil ti meldinger. Last ned CSV-filen for å filtrere hele postboksen etter avsender eller finne svar med et bestemt emne. Hver melding får en egen rad i filrekkefølge, også når flere tilhører samme samtale.

- **Gmail:** Pakk ut Google Takeout-arkivet og velg en `.mbox`-fil i Mail-mappen.
- **Thunderbird:** For en MBOX-mappe velger du filen med for eksempel navnet `Inbox`. Den tilhørende `Inbox.msf` er bare en indeks.
- **Apple Mail:** Åpne den eksporterte `.mbox`-mappen og velg filen `mbox`.

## Hva CSV-filen inneholder

De fem kolonnenavnene er like på alle språk. `Date` beholder hodeteksten og tidssonen. `From` og `To` inneholder navn og adresser. `Subject` inneholder dekodet emne, og `Message-ID` kan identifisere kopier. Manglende verdier er tomme. For eksempel står to mottakere i samme celle.

Importer filen som UTF-8 med komma som skilletegn. Velg tekstkolonner for å bevare datoene som skrevet. En apostrof beskytter tekst som kan tolkes som en regnearkformel. CSV-filen kan fortsatt avsløre private adresser og emner.

Meldingstekst og vedlegg er utelatt. Bruk [MBOX Viewer](../mbox-viewer/) for å lese hele e-posten. For separate EML-, EMLX- eller MSG-filer, bruk [Email to CSV Converter](../email-to-csv-converter/).
