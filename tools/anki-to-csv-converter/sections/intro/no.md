## Åpne en Anki-kortstokk i et regneark

Velg en **Anki-kortstokk (.apkg)** for å forhåndsvise notatene. Last ned CSV-filen og importer den i Excel, Google Regneark eller LibreOffice Calc. Velg UTF-8 som tegnkoding og komma som skilletegn. Velg tekstformat for kolonnene under importen for å beholde innledende nuller og unngå at verdier automatisk gjøres om til datoer.

Som standard henter verktøyet ut lesbar tekst fra HTML. For eksempel blir `<b>Paris</b>` til **Paris**. Velg **Behold opprinnelig HTML** for å ta vare på den lagrede HTML-koden. Uansett hva du velger, åpner ikke verktøyet eksterne lenker eller laster ned bilder.

## Hvorfor kan det være færre rader enn kort?

Anki lagrer informasjon i notater og bruker maler til å lage kort. Ett notat med **Paris** og **Frankrike** kan gi to kort slik at du kan øve begge veier. Notatet tar likevel bare opp én rad i CSV-filen.

Kolonnene heter `Field 1`, `Field 2` og så videre, i den rekkefølgen feltene er lagret. Til slutt kommer `Tags`. De to første feltene er ofte forsiden og baksiden, men egendefinerte notattyper kan ha andre felt. Kortere rader fylles ut med tomme celler. Etikettene skilles med mellomrom. Markeringer for utfyllingsoppgaver blir stående i teksten. Verktøyet setter en apostrof foran celleinnhold som regnearket kan tolke som en formel.

## Hva inneholder CSV-filen?

Verktøyet leser både nye og eldre kortstokkpakker. Mediefiler, kortmaler, informasjon om hvilken kortstokk kortene tilhører, og repetisjonslogg utelates. Henvisninger til mediefiler, for eksempel navn på lydfiler, kan bli stående i feltene. Behold den opprinnelige kortstokken som sikkerhetskopi.

Filen kan være på opptil 200 MiB og inneholde opptil 50 000 notater. Databasen kan være på opptil 32 MiB etter utpakking. Store enkeltnotater og tabeller med svært mange kolonner kan også overskride grensene. Eksporter om nødvendig én mindre kortstokk om gangen uten mediefiler.

Bruk [CSV-redigeringsverktøyet](../csv-editor/) for å gi kolonnene nye navn, eller [konverter CSV til Anki](../csv-to-anki-converter/) for å lage en ny kortstokk med tosidige kort.
