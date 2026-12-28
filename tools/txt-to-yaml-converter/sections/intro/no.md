## Gjør en tekstkolonne om til en YAML-liste

Lim inn en kolonne med navn, produktkoder eller testdata, eller åpne en UTF-8-kodet TXT-fil. Standardmodusen lager en YAML-sekvens med én tekststreng per ikke-tomme linje. Rekkefølge, duplikater og mellomrom i hver linje beholdes, også i begge ender.

Lim for eksempel inn disse tre linjene.

```text
001
true
North: blue
```

En YAML-leser vil se tre tekststrenger, tilsvarende `["001", "true", "North: blue"]`. Konvertereren legger til anførselstegn der det trengs, slik at innledende nuller beholdes, `true` forblir tekst og kolon ikke oppretter en nøkkel. Du kan kopiere resultatet til en konfigurasjonsfil eller laste det ned som `.yaml`.

## Hold en melding eller mal samlet

Velg alternativet for én tekststreng for en e-postmal, versjonsmerknader eller et avsnitt. Hele inndata blir én YAML-verdi. Tomme linjer og det siste linjeskiftet har betydning. Linjeavslutninger fra Windows og eldre Mac-maskiner normaliseres til LF i begge moduser.

## Hva om teksten allerede har nøkler?

Dette verktøyet behandler hver linje som data. Det utleder ikke en konfigurasjonsstruktur fra tegnsetting. For å bevare eksisterende nøkler og verdier kan du bruke [JSON til YAML-konvertereren](/no/tools/json-to-yaml-converter/), [TOML til YAML-konvertereren](/no/tools/toml-to-yaml-converter/) eller [.env-konvertereren](/no/tools/env-converter/).
