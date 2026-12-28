## Gjør et regneark om til en Anki-kortstokk

Kopier to kolonner fra Excel eller Google Regneark og lim dem inn her. Første kolonne blir forsiden av hvert kort og den andre baksiden. Du kan også åpne en UTF-8 CSV- eller TSV-fil. Hvis første rad inneholder kolonnenavn, velg å hoppe over den.

For eksempel lager `Capital of Japan?,Tokyo` et kort som spør om Japans hovedstad og viser Tokyo. I en kommaseparert fil setter du et felt med komma i doble anførselstegn, som `"Paris, France",Europe`. For linjeskift i et felt setter du hele feltet i anførselstegn. Sjekk forhåndsvisningen før nedlasting.

## Importer .apkg-filen

Gi kortstokken navn og last ned pakken. Åpne den i Anki eller velg Fil → Importer i Anki Desktop. Pakken inneholder ett grunnleggende kort per datarad. Forside og bakside er allerede koblet, så du trenger ikke velge skilletegn i Anki.

Hver nye nedlasting oppretter et separat sett med notater. Import av nygenererte pakker med samme innhold kan lage duplikater. Konvertereren håndterer bare ren tekst. Den legger ikke inn medier, viser ikke HTML og lager ikke omvendte kort. Hold inndata innenfor 256 KiB og 5000 kort.

Bruk [CSV-redigereren](../csv-editor/) for å velge to kolonner fra en større tabell. Prøv [kortgeneratoren](../flashcard-maker/) for å studere direkte i nettleseren.
