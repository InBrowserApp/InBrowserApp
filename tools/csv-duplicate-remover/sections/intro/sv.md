## Ta bort dubbla rader ur en CSV

Klistra in ett kalkylbladsområde eller öppna en UTF-8-fil. Kontrollera avgränsaren i förhandsvisningen, särskilt vid decimalkomma. Ändra den automatiska identifieringen om kolumnerna ser fel ut. Stäng av **Första raden är rubrik** om första posten innehåller data. Tomma rader hoppas över, men radbrytningar inom citattecken hör till fältet.

**Hela raden** jämför alla fält. Välj **Valda kolumner** och ett ordernummer eller en e-postadress för att hitta upprepade beställningar eller kontakter. Flera kolumner bildar en kombinerad nyckel, exempelvis ordernummer och artikelkod. Om ett valt fält är tomt behålls raden separat så att orelaterade poster inte slås ihop.

## Vilken post ska behållas?

Anta att raderna är `A7,Te,2`, `B8,Kaffe,1` och `A7,Te,5`. Alla tre skiljer sig som hela rader. Jämförelse av första kolumnen med sista träffen behållen ger `B8,Kaffe,1` följt av `A7,Te,5`. Vyn med borttagna rader innehåller `A7,Te,2`. Sista betyder sist i indata, så kontrollera ordningen före uppdateringar.

Jämförelsen är exakt. Versaler, mellanslag och inledande nollor spelar roll. `007` och `7` är olika. Använd [CSV-redigeraren](/sv/tools/csv-editor/) för att rätta inkonsekventa uppgifter före jämförelsen.

## Granska och exportera

Växla mellan behållna och borttagna rader för att förhandsgranska de första tio av varje. Kopiering och nedladdning exporterar alla rader i den aktiva uppsättningen i källordning, med samma avgränsare och valfri rubrik. Citeringen kan ändras. Formelliknande text bevaras, så importera okända filer som text i ett kalkylblad.

Bearbetningen sker i webbläsaren. Gränsen är 256 KiB UTF-8-text, 100 kolumner och 50 000 celler inklusive rubrik. För att rensa flera exporter tillsammans, [slå först ihop CSV-filerna](/sv/tools/merge-csv-files/).
