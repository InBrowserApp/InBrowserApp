## Dölj kolumner i en CSV-fil

Öppna en UTF-8-fil eller klistra in celler från ett kalkylblad. Första raden måste innehålla unika kolumnnamn. Kontrollera att avgränsaren ger de kolumner du väntar dig innan du väljer vad som ska döljas. Bearbetningen stannar i den här webbläsarfliken.

- **Behåll** bevarar kolumnen och dess värden.
- **Ta bort** tar bort hela kolumnen inklusive rubriken.
- **Maskera** ersätter varje icke-tomt värde med `***`. Tomma fält förblir tomma.
- **Ersätt med ID:n** ger varje unikt icke-tomt värde ett löpnummer inom sin kolumn. Jämförelsen är exakt och tar hänsyn till versaler och mellanslag.

## Dela ett exempel utan kundnamn

Anta att den första kolumnen innehåller `Mina`, `Leo` och `Mina` för tre beställningar. Ersätt kolumnen med ID:n för att få `ID-1-1`, `ID-1-2` och `ID-1-1`. Ta bort e-postkolumnen och behåll beställningsbeloppen. Mottagaren kan gruppera den första och tredje beställningen utan att se kundens namn.

ID:n tilldelas separat för varje kolumn i den ordning värdena först förekommer. De kan ändras när du ändrar radernas ordning. Använd dem inte för att koppla ihop kunder mellan olika exporter.

## Kontrollera resultatet innan du delar det

Att ersätta identifierare är pseudonymisering. Ovanliga datum, platser, fritext eller upprepade mönster kan fortfarande avslöja identiteter. Verktyget upptäcker inte personuppgifter automatiskt. Kontrollera rubrikerna, alla behållna kolumner och hela den exporterade filen. Använd [verktyget för att dölja text](../text-redactor/) för känsliga formuleringar i anteckningar.

Kopiera resultatet som tabbavgränsad text till ett kalkylblad eller ladda ner en UTF-8 CSV-fil. En apostrof läggs före möjliga formler vid export. Helt tomma källrader hoppas över. Använd [CSV-redigeraren](../csv-editor/) för att rätta enskilda celler.
