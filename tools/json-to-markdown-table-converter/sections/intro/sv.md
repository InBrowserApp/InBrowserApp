## Gör en JSON-array till en Markdown-tabell

Klistra in en array med objekt eller öppna en UTF-8-kodad JSON-fil. Varje objekt blir en rad. Fält som hittas senare i arrayen får också kolumner. Granska förhandsvisningen och kopiera Markdown till en GitHub-README, ett ärende eller en pull request. Du kan också ladda ner en `.md`-fil.

Exempelvis ger `[{"name":"Maya","score":0},{"name":"Leo"}]` två rader med `name` och `score`. Mayas poäng är `0`. Leos cell är tom eftersom fältet saknas. Ett uttryckligt `null` visas som texten `null`. Stora numeriska ID:n behåller sina siffror.

## Nästlade fält och arrayer

Med expansion på ger `{"contact":{"city":"Oslo"}}` en kolumn som heter `contact.city`. En punkt i en bokstavlig nyckel markeras med omvänt snedstreck för att skilja den från en nästlad sökväg. Stäng av expansion för att behålla objektet som kompakt JSON. Arrayer stannar alltid i en cell.

Om svaret omsluter posterna i ett fält som `data`, kopiera bara den arrayen. Använd [JSON-formateraren](/sv/tools/json-formatter/) för att först undersöka strukturen.

## Vad händer med Markdown-tecken?

Konverteraren escape-markerar vertikalstreck och formateringstecken så att ett värde som `A|B` stannar i en cell. Radbrytningar i strängar blir `<br>`. Förhandsvisningen visar data. Visningsdetaljer som automatiska länkar beror på destinationen. Använd [Markdown-tabellredigeraren](/sv/tools/markdown-table-editor/) för att ändra justering eller enskilda celler.

Bearbetningen sker i webbläsaren. Indata är begränsade till 64 KiB, 50 kolumner och 2 000 dataceller inklusive tomma celler.
