## Eksporter X-innlegg til CSV

Be om en kopi av dataene dine i kontoinnstillingene på X (tidligere Twitter). Når nedlastingen er klar, pakk ut ZIP-filen på enheten og åpne `data`-mappen. Velg `tweets.js` eller eldre `tweet.js`. Hvis du også ser filer som `tweets-part1.js`, velg dem samlet.

Forhåndsvis opptil ti innlegg og last ned hele CSV-filen. Bare valgte innleggsfiler leses. Konvertereren trenger ikke passord, direktemeldinger eller mediemappen. Den leser JSON i arkivtilordningen uten å kjøre JavaScript.

## Hva inneholder hver rad?

Hvert lesbart innlegg blir én rad. De første kolonnene viser UTC-tid, arkivert tekst, likerklikk og reposter. To filer med 80 og 20 gyldige innlegg gir for eksempel **100 rader** pluss overskrift. Radene følger filvalget og deretter arkivrekkefølgen. Gjentatte innlegg beholdes.

CSV-filen inneholder også innleggs-ID og lenke, språk, svardetaljer, emneknagger og utvidede nettlenker når tilgjengelig. Antallene gjenspeiler eksportdatoen. Kortlenker i teksten beholdes som arkivert. Mediefiler og separate filer for lange innlegg utelates. Oppføringer uten brukbar ID eller tekstfelt telles som utelatt.

## Behold lange ID-er i Excel

Importer UTF-8-filen som kommaseparerte data. Sett kolonnene for innlegg- og svar-ID til **Tekst** før lasting. Direkte åpning kan avrunde lange tall. Felt som kan starte en regnearkformel kan få en beskyttende apostrof.

Bruk [CSV Editor](../csv-editor/) for å filtrere rader eller [CSV Column Redactor](../csv-column-redactor/) for å fjerne sensitive kolonner før deling. Kontroller også innleggsteksten for personopplysninger.
