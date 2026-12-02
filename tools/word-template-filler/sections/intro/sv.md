## Så fyller du i en Word-mall med CSV-data

Skriv en platshållare som `{{Name}}` där värdet ska hamna i Word-dokumentet. Använd `Name` som kolumnrubrik i CSV-filen och ange varje mottagares värde på en egen rad. Välj **Word-mall** och **CSV-data** och använd sedan **Skapa Word-filer** och **Ladda ner ZIP**.

Skriv till exempel `Grattis, {{Name}}!` i en diplommall. En CSV-fil med kolumnrubriken `Name` och varsin rad för `Alex` och `Mina` ger två Word-filer med respektive namn ifyllt. Filerna numreras i samma ordning som raderna i CSV-filen.

## Förbered mallen och uppgifterna

Spara mallen som en okrypterad DOCX-fil. Platshållare för text kan finnas i stycken, tabeller, sidhuvuden och sidfötter. Texten som infogas får platshållarens formatering, så du kan formatera fälten i Word i förväg.

Använd första raden i CSV-filen för unika kolumnnamn. Skriv namnen precis som i platshållarna, med samma stora och små bokstäver och samma mellanslag som i till exempel `{{First name}}`. Extra kolumner kan vara kvar i CSV-filen. Tomma celler ger tom text. Spara kalkylblad som UTF-8-kodad CSV för att behålla bokstäver med accenter och tecken från andra skriftsystem. Textvärden som `00123` behåller inledande nollor.

## Öppna och granska de ifyllda Word-filerna

Packa upp ZIP-filen och granska en av de skapade DOCX-filerna innan du skickar resten. Mallen, uppgifterna och de skapade filerna stannar i webbläsaren. Använd [Visare för Microsoft Word](../microsoft-word-viewer/) för att öppna en fil och [Jämför Word-dokument](../compare-word-documents/) för att kontrollera skillnader i ordalydelse mellan två filer.
