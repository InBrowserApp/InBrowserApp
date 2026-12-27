## Slik slår du sammen to kolonner linje for linje

Lim inn en liste i hver kolonne, i samme rekkefølge. Den første linjen i den ene listen kobles sammen med den første i den andre, den andre med den andre og så videre. Du kan koble navn til e-postadresser, slå sammen for- og etternavn eller legge til etiketter på produktkoder uten en regnearkformel.

Lim for eksempel inn disse produktkodene og etikettene i hver sin kolonne. Velg **Egendefinert** og skriv inn `-` med et mellomrom på hver side av bindestreken.

| Første kolonne | Andre kolonne | Sammenslått tekst |
| -------------- | ------------- | ----------------- |
| A01            | Blue          | A01 - Blue        |
| A02            |               | A02 -             |
| A03            | Red           | A03 - Red         |

Den tomme linjen sørger for at `Red` fortsatt kobles til `A03`. Også det andre resultatet slutter med skilletegnet, inkludert mellomrommet til slutt.

## Hva skjer hvis listene har ulik lengde?

Den lengste listen bestemmer antall linjer i resultatet. Manglende oppføringer er tomme, og skilletegnet beholdes på hver linje. Ett enkelt linjeskift på slutten av en kolonne avslutter den siste linjen. Hvert ekstra linjeskift legger til en tom linje. Mellomrom og duplikater bevares.

Velg **Tabulator** for å lime inn i to regnearkkolonner, **Mellomrom** for navn eller **Ingen** for å sette sammen kodefragmenter direkte. Bruk **Bytt om kolonnene** for å snu rekkefølgen. Kopier resultatet eller last ned en UTF-8-tekstfil. Verdiene er ren tekst; kontroller data fra upålitelige kilder før du limer dem inn i et regneark som beregner formler.

## Når rekkefølgen på radene er forskjellig

Hvis listene er sortert forskjellig, kan du [slå sammen CSV-filer ved hjelp av en felles kolonne](../join-csv-files/), for eksempel en produkt-ID. For å koble hver oppføring til alle mulige alternativer kan du bruke [generatoren for listekombinasjoner](../list-combination-generator/). For å legge hele dokumenter etter hverandre kan du [slå sammen tekstfiler](../merge-text-files/).
