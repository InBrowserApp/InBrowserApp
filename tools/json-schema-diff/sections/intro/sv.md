## Jämför JSON Schema-versioner inför en API-ändring

Granska två versioner av ett JSON-schema för att se vilka egenskaper som blivit obligatoriska, vilka typer som ändrats och vilka enumvärden som lagts till eller tagits bort. Klistra in varje schema eller öppna en lokal JSON-fil. Jämförelsen sker i webbläsaren.

## Hitta skillnaderna i schemat

Lägg den publicerade versionen under **Före** och den föreslagna versionen under **Efter**. Välj sedan **Jämför scheman**. Med **Ladda exempel** får du se ett schema för ett API-svar där `name` blir obligatoriskt, `id` ändras från `integer` till `string` och `archived` läggs till som enumvärde för `status`.

Resultatet visar en JSON Pointer för varje nyckelord som ändrats. Till exempel pekar `/properties/id/type` på deklarationen `type` för `id`. Använd grupperna för att granska obligatoriska egenskaper, typer eller enumvärden, eller filtrera på en del av en pekare. Om bara ordningen på obligatoriska egenskaper, typnamn eller enumvärden ändras förblir jämförelseresultatet detsamma.

## Bedöm hur API:et påverkas

Jämförelsen följer deklarerade egenskaper, namngivna definitioner i `$defs` och `definitions` samt scheman för arrayelement. Den visar också ändringar i själva `$ref`-referensen. Om du vill granska innehållet i en separat refererad fil kan du jämföra versionerna av den filen direkt.

När en egenskap blir obligatorisk är det läge att kontrollera data där den saknas. Om ett enumvärde tas bort bör du gå igenom exempel och klienter som fortfarande skickar värdet. Rapporten omfattar de nyckelord som visas. Använd en JSON Schema-validerare med representativa data för att kontrollera helhetseffekten av schemat och dess valideringsregler.
