## Gör om en JSON-array till en HTML-tabell

Klistra in en array med objekt eller öppna en UTF-8-kodad JSON-fil. Varje objekt blir en rad och varje fält en kolumnrubrik. Om ett API-svar innehåller listan i ett fält som `data` kan du använda [JSON-formateraren](../json-formatter/) för att hitta och kopiera enbart arrayen.

Till exempel ger `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` två rader och tre kolumner. Mayas poäng förblir `0`. Leos saknade poäng ger en tom cell. Ett uttryckligt `null` visas som text. Långa numeriska ID:n behåller alla sina siffror.

## Så blir kapslade fält kolumner

När expandering är på skapar `{"contact":{"city":"Oslo"}}` en kolumn med namnet `contact.city`. En bokstavlig punkt i ett fältnamn får ett omvänt snedstreck så att de två sökvägarna hålls isär. Stäng av expanderingen för att behålla varje kapslat objekt som kompakt JSON. Arrayer ligger alltid kvar i en enda cell.

## Kopiera tabellen eller ladda ner en sida

Kontrollera förhandsvisningen och kopiera sedan `<table>`-fragmentet till HTML-källkoden för en rapport eller ett blogginlägg. Kolumnrubriker använder `<th scope="col">` så att skärmläsare kan koppla dem till dataceller. Konverteraren skriver `A&B` som `A&amp;B`, behandlar taggar som text och gör om radbrytningar till `<br>`. Webbplatsens CSS styr utseendet.

Ladda ner den fristående HTML-filen för att öppna den direkt i en webbläsare. Använd [JSON till Markdown-tabell](../json-to-markdown-table-converter/) för en README. Använd [CSV till HTML-tabell](../csv-to-html-table-converter/) för kalkylbladsceller.

Konverteringen sker lokalt. Gränserna är 64 KiB UTF-8-indata, 50 kolumner och 2 000 dataceller inklusive tomma celler.
