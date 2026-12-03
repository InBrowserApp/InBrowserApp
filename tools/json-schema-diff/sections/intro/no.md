## Sammenlign JSON Schema-versjoner før en API-endring

Se gjennom to versjoner av et JSON Schema for å finne egenskaper som er blitt obligatoriske, typer som er endret, og enum-verdier som er lagt til eller fjernet. Lim inn skjemaene eller åpne lokale JSON-filer. Sammenligningen skjer i nettleseren.

## Finn hvor skjemaet har endret seg

Legg den publiserte versjonen under **Før** og den foreslåtte versjonen under **Etter**. Velg deretter **Sammenlign skjemaer**. Med **Last inn eksempel** ser du et skjema for et API-svar der `name` blir obligatorisk, `id` endres fra `integer` til `string`, og `archived` legges til blant enum-verdiene for `status`.

Resultatet viser en JSON Pointer for hvert endrede nøkkelord. For eksempel peker `/properties/id/type` til `type`-deklarasjonen for `id`. Bruk gruppene for å se gjennom obligatoriske egenskaper, typer eller enum-verdier, eller filtrer etter en del av en peker. En endret rekkefølge påvirker ikke sammenligningen av lister over obligatoriske egenskaper, typer eller enum-verdier.

## Vurder konsekvensene for API-et ditt

Sammenligningen omfatter deklarerte egenskaper, navngitte definisjoner i `$defs` og `definitions` og skjemaer for arrayelementer. Den viser også endringer i selve `$ref`. Sammenlign de to versjonene av den refererte filen direkte hvis du vil undersøke endringer i innholdet der.

Hvis en egenskap har blitt obligatorisk, kan du sjekke nyttelastene som utelater den. Hvis en enum-verdi er fjernet, kan du sjekke eksempler og klienter som fortsatt sender den. Rapporten dekker nøkkelordene som vises. Bruk en JSON Schema-validator med representative nyttelaster for å sjekke hvordan skjemaet og valideringsreglene virker sammen.
