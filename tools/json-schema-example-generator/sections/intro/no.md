## Generer et JSON-eksempel fra et skjema

Lim inn et JSON-skjema eller åpne en JSON-fil i UTF-8. Velg deretter **Generer eksempel**. Verktøyet lager et eksempel og sjekker det mot skjemaet før du ser resultatet. Kopier eller last ned JSON til API-dokumentasjon, testdata eller utvikling. Både generering og validering skjer i nettleseren.

## Slik velger generatoren verdier

Generatoren tar hensyn til egenskaper og krav som obligatoriske felt, tillatte verdier fra `enum`, elementer i lister og vanlige tekstformater. Den prøver verdier fra `examples` eller `default` når de finnes, og kan generere alternativer hvis verdiene ikke består valideringen. Hvis `role` for eksempel bare tillater `"admin"` og `"member"`, bruker resultatet én av disse rollene. Generer på nytt for å prøve en annen kombinasjon.

## Skjemaversjoner og referanser

Bruk JSON Schema Draft 7 eller 2020-12. Et skjema uten `$schema` tolkes som 2020-12. Bruk en lokal JSON Pointer for å vise til definisjoner i samme fil, som i `"$ref": "#/$defs/user"`. Prøv et enklere skjema hvis verktøyet ikke finner et passende eksempel. Også med et gyldig skjema kan det hende at generatoren ikke finner en verdi som passer.
