## Sammanfoga CSV-filer med en rubrikrad

Välj två eller fler CSV- eller TSV-filer eller släpp dem samtidigt. Första raden i varje fil innehåller kolumnnamnen. Förhandsgranskningen visar hur data hamnar. Flytta en fil med pilarna och välj **Ladda ner sammanfogad CSV**. Raderna i varje fil behåller sin ursprungliga ordning, inklusive dubbletter.

## Vad händer om kolumnerna har olika ordning?

Prova månadsrapporterna. Januari har `Order ID,Item,Units` och februari har `Item,Order ID,Region`. Den kombinerade filen har fyra kolumner i ordningen `Order ID,Item,Units,Region`. Februaris ordernummer hamnar under `Order ID` trots att kolumnen har flyttats. Region för januari och antal för februari lämnas tomma.

Kolumnerna visas i den ordning de först förekommer. Blanksteg runt en rubrik ignoreras, men `SKU` och `sku` är separata kolumner. Byt namn på tomma eller upprepade rubriker i [CSV-redigeraren](../csv-editor/) före sammanfogningen. Välj **Inkludera källfilens namn i varje rad** för att spåra en rad till dess rapport. En ny kolumn med namnet `source_file` läggs till, med ett numeriskt suffix om namnet redan används.

## Lägga till rader eller matcha poster efter ID?

Lägg till rader när varje fil innehåller ytterligare poster av samma typ, till exempel order från olika månader. Om en fil innehåller order och en annan kunduppgifter, använd [Sammanfoga CSV-filer efter kolumn](../join-csv-files/) för att matcha dem efter kund-ID. Använd [CSV-delaren](../csv-splitter/) för att dela upp den kombinerade filen i mindre filer för import.

## Vilka CSV-format fungerar?

Använd UTF-8 eller UTF-16 med en byteordningsmarkering. Verktyget identifierar vanliga avgränsare som komma, semikolon, tabbar och lodstreck. Om decimalkomman stör identifieringen, skriv `sep=;` på en egen rad ovanför rubrikraden för att använda semikolon som avgränsare. Radbrytningar inom citattecken behålls i cellen och tomma rader hoppas över. Den nedladdade filen är en kommaseparerad UTF-8-fil med byteordningsmarkering. Värden som `00123` behåller sina nollor i CSV-filen. Importera kolumnen som text för att behålla nollorna synliga i ett kalkylblad.

Sammanfogningen sker i webbläsaren. Cellvärden bevaras, även text som ett kalkylprogram kan köra som en formel. Granska filer från okända källor innan du öppnar resultatet i ett kalkylprogram.
