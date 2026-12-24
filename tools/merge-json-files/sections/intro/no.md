## Kombiner JSON-filer i rekkefølge

Velg minst to UTF-8-kodede JSON-filer. Hver fil må inneholde én fullstendig JSON-verdi. Flytt filene eller sorter etter filnavn slik at `part2.json` kommer før `part10.json`. Sjekk forhåndsvisningen og kopier resultatet eller last ned `merged.json`. Behandlingen skjer i nettleseren.

## Slå sammen arrayer og nestede objekter

For separate sider i et API-svar gir sammenslåing av `[1, 2]` og `[2, 3]` resultatet `[1, 2, 2, 3]`. Rekkefølge og duplikater beholdes. Det samme gjelder arrayer inne i objekter.

Konfigurasjonsobjekter slås sammen nøkkel for nøkkel. Kombinasjonen av `{"ui":{"theme":"light","size":12}}` og `{"ui":{"theme":"dark"}}` beholder `size` som 12 og endrer `theme` til `"dark"`. Når samsvarende verdier ikke er to arrayer eller to objekter, vinner den siste verdien. Også `null` erstatter den tidligere verdien uten å slette nøkkelen. Sjekk antall erstatninger før nedlasting.

## Hold hvert dokument separat

Velg **ett arrayelement per fil** for å beholde hver rotverdi intakt, inkludert strenger, tall og blandede typer. For eksempel blir `[1, 2]` og `[3]` til `[[1, 2], [3]]`. Store numeriske ID-er beholder sifrene.

For en fil med én JSON-verdi per linje, bruk først [JSON- og JSONL-konvertereren](/no/tools/json-jsonl-converter/). Bruk [JSON-sammenligningen](/no/tools/json-diff-path/) for å undersøke endringer mellom to versjoner.
