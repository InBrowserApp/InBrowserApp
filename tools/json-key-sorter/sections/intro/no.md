## Sorter JSON-nøkler før du sammenligner filer

Lim inn JSON eller åpne en UTF-8-fil. Nøkler sorteres som standard i stigende rekkefølge. Velg synkende rekkefølge for å snu sammenligningen i hvert objekt. Kopier det formaterte resultatet eller last ned en JSON-fil. Behandlingen skjer i nettleseren.

For eksempel blir `{"z":2,"a":[{"y":1,"b":0},3]}` til `{"a":[{"b":0,"y":1},3],"z":2}` med innrykk. Objektet i arrayen sorteres også. Tallet `3` blir stående på andre plass fordi rekkefølgen i arrayen kan ha betydning.

Bruk samme rekkefølge på begge versjoner av en konfigurasjonsfil før du bruker [Text Diff](../text-diff/). Da er det lettere å se endrede verdier. Bruk [JSON Formatter](../json-formatter/) for å endre bare mellomrommene.

## Hvordan sammenlignes egenskapsnavn?

Sorteringen sammenligner dekodede navn etter UTF-16-kodeenheter og skiller mellom store og små bokstaver. I stigende rekkefølge kommer `"10"` før `"2"` og `"Z"` før `"a"`. Rekkefølgen er lik på tvers av grensesnittspråk. Strenger beholder escape-sekvensene sine, og tall som `9007199254740993`, `-0` og `1.20e+3` beholder sin opprinnelige skrivemåte.

## Hvorfor ble inndata avvist?

Dupliserte navn kan føre til at en JSON-leser forkaster en verdi. I samme objekt viser `"a"` og `"\u0061"` til samme nøkkel. Rett opp duplikater før sortering. Hvert objekt i en array kan likevel ha sin egen nøkkel `"a"`.

Bruk streng JSON med doble anførselstegn. Ved kommentarer, avsluttende kommaer eller manglende anførselstegn, se gjennom endringene [JSON Repair](../json-repair/) foreslår. Grensene er 1 MiB inndata, 50 000 verdier inkludert beholdere, 64 nestingsnivåer og 2 MiB formaterte utdata. Innrykk kan gjøre dypt nestede filer mye større.
