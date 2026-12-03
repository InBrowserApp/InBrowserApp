## Sammanställ svar från PDF-formulär i Excel

Välj de ifyllda PDF-formulären du har fått. Kontrollera filnamnen och fältvärdena i förhandsgranskningen och välj **Ladda ner Excel-fil (.xlsx)**. Arbetsboken innehåller en rad per läsbar PDF-fil och en kolumn per formulärfält. För varje PDF-fil som saknar fält som stöds anges orsaken i fillistan, så att du kan hitta och kontrollera originalet.

Om exempelvis 40 leverantörer skickar tillbaka samma registreringsformulär kan du se kontaktpersonernas namn, leverantörsnummer och valen i kryssrutorna i ett enda Excel-blad. Text som `00124` behåller sina inledande nollor. Kryssrutor sparas som booleska värden i Excel. Om flera alternativ har valts i samma lista visas de på separata rader i en och samma cell.

## Vilka PDF-filer går att använda?

Använd interaktiva PDF-formulär med fält som går att klicka på eller skriva i. De kallas även AcroForms. Verktyget läser textfält, kryssrutor, alternativknappar, rullgardinsmenyer och listrutor. Om ett fält är obesvarat eller saknas blir motsvarande cell tom. I fillistan ser du vilka PDF-filer som hoppades över för att de inte gick att läsa eller använder XFA-formulär.

Om någon har skrivit ut eller plattat till sitt ifyllda formulär är svaren en fast del av sidan. Be om en sparad interaktiv kopia för att få med formuläret i exporten. Om du behöver rader och kolumner från en tabell på en PDF-sida använder du [Extrahera tabeller från PDF](/sv/tools/extract-pdf-tables/). Formulären bearbetas i din webbläsare.

## Hur kopplas fält i olika filer ihop?

Arbetsboken använder PDF-filernas exakta interna fältnamn. De kan skilja sig från etiketterna bredvid fälten. Svar från fält med samma namn hamnar i samma kolumn. Olika fältnamn får egna kolumner. Använd helst kopior av samma mall och kontrollera förhandsgranskningen om någon har skickat en annan version.
