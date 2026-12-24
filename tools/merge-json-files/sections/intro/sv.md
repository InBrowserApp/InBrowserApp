## Kombinera JSON-filer i ordning

Välj minst två UTF-8-kodade JSON-filer. Varje fil måste innehålla ett fullständigt JSON-värde. Flytta filerna eller sortera efter filnamn så att `part2.json` hamnar före `part10.json`. Granska förhandsvisningen och kopiera resultatet eller ladda ner `merged.json`. Bearbetningen sker i webbläsaren.

## Slå ihop arrayer och nästlade objekt

För separata sidor i ett API-svar ger sammanslagning av `[1, 2]` och `[2, 3]` resultatet `[1, 2, 2, 3]`. Ordning och dubbletter bevaras. Samma regel gäller arrayer inuti objekt.

Konfigurationsobjekt slås ihop nyckel för nyckel. Kombinationen av `{"ui":{"theme":"light","size":12}}` och `{"ui":{"theme":"dark"}}` behåller `size` som 12 och ändrar `theme` till `"dark"`. När matchande värden inte är två arrayer eller två objekt vinner det senare värdet. Även `null` ersätter det tidigare värdet utan att ta bort nyckeln. Kontrollera antalet ersättningar före nedladdning.

## Behåll varje dokument separat

Välj **ett arrayelement per fil** för att behålla varje rotvärde intakt, inklusive strängar, tal och blandade typer. Till exempel blir `[1, 2]` och `[3]` till `[[1, 2], [3]]`. Stora numeriska ID:n behåller sina siffror.

För en fil med ett JSON-värde per rad, använd först [JSON- och JSONL-konverteraren](/sv/tools/json-jsonl-converter/). Använd [JSON-jämförelsen](/sv/tools/json-diff-path/) för att granska ändringar mellan två versioner.
