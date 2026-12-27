## Konvertera en datumkolumn till YYYY-MM-DD

Kopiera en datumkolumn utan rubrik från kalkylbladet. Klistra in den här, välj indataordning och välj `YYYY-MM-DD` för ISO 8601-datum. Med dagen först blir exempelvis `9/2/2024` till `2024-02-09`. Tomma rader finns kvar så att du kan klistra in resultaten bredvid källkolumnen.

Ställ in målcellerna som ren text före inklistring för att behålla exakt formatering och inledande nollor. Du kan också ladda ner datumen som TXT. Konverteringen sker i webbläsaren.

## Betyder 03/04/2026 mars eller april?

Med `DD/MM/YYYY` är datumet 3 april. Med `MM/DD/YYYY` är det 4 mars. Automatiskt läge kontrollerar varje rad separat och ber dig välja ordning när båda tolkningarna är möjliga. Ett snedstreck ensamt visar inte vilken konvention avsändaren använde.

För åtta siffror utan avgränsare väljer du ordningen uttryckligen. Exempelvis är `20240229` med året först den 29 februari 2024. Samma dag 2023 är ogiltig. Åren går från `0001` till `9999` i den gregorianska kalendern. Verktyget ändrar skrivformatet utan att flytta datum mellan tidszoner.

## Vilka datum kan jag klistra in?

Använd numeriska datum utan tider. För ett värde som `45292`, använd [Excel-datumkonverteraren](../excel-date-converter/). För sekunder eller millisekunder sedan 1970, använd [Unix-tidsstämpelkonverteraren](../unix-timestamp-converter/). För en ny datumserie, prova [datumlistegeneratorn](../date-list-generator/).
