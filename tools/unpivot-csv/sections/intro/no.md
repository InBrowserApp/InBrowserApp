## Gjør en bred tabell om til langt format

Månedlige salgsrapporter har ofte én kolonne for hver måned. Mange diagrammer, databaser og analyseverktøy trenger én datokolonne og én verdikolonne. **Oppheving av pivotering** gjentar identifikatorene for hver måling. Enkeltoppføringer bevares uten å summeres.

Lim inn et område fra Excel eller Google Regneark, eller åpne en CSV- eller TSV-fil i UTF-8. Bruk en overskriftsrad med et unikt navn for hver kolonne. Merk kolonnene du vil beholde, for eksempel produkt og butikk. Gi de to nye kolonnene nye navn ved behov. Forhåndsvisningen følger først den opprinnelige radrekkefølgen og deretter kolonnerekkefølgen.

## Eksempel med to måneder

Med overskriftene `Produkt,Jan,Feb` og raden `Te,12,9` beholder du Produkt og kaller de nye kolonnene Måned og Salg. Resultatradene er `Te,Jan,12` og `Te,Feb,9`. Ti produkter og tolv månedskolonner gir **120 rader** når tomme verdier tas med.

La **Hopp over tomme verdier** være avslått for å bevare manglende målinger. Når valget er på, fjernes tomme celler, mens null beholdes. For identifikatorer med innledende nuller bør du importere den nedlastede CSV-filen som tekst i regnearket. Ved eksport setter verktøyet en apostrof foran mulige formler.

## Når bør jeg heller transponere eller pivotere?

Bruk [CSV-transponering](../csv-transposer/) for å bytte om hele rad- og kolonneaksene. Bruk [pivottabellgeneratoren](../pivot-table-generator/) for å oppsummere lange oppføringer etter gruppe. For en Excel-arbeidsbok kopierer du først området eller [eksporterer regnearket til CSV](../spreadsheet-data-export/).
