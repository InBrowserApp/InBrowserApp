## Dela upp ett Excel-blad i flera filer

Öppna en XLSX-arbetsbok, välj ett synligt kalkylblad och välj kolumnen som identifierar grupperna. Kontrollera värden, radantal och filnamn innan du hämtar ZIP-filen. Packa upp arkivet för att få en Excel-fil per grupp. Bearbetningen sker i webbläsaren.

En orderlista har till exempel tre rader med regionerna Öst, Väst och Öst. Välj regionkolumnen för att få två filer. Filen Öst innehåller den första och tredje ordern i ursprunglig ordning. Filen Väst innehåller bara den andra. Varje fil börjar med samma rubrikrad.

## Så grupperas raderna

Den första icke tomma raden är rubrikraden. Kolumnbokstäver hjälper dig att skilja på identiska eller saknade rubriker. Tomma rader hoppas över. Rader med en tom grupperingscell hamnar i en separat fil. Skillnad görs på stora och små bokstäver och blanksteg har betydelse. Ett tal och samma siffror sparade som text är olika värden. Filerna numreras så att liknande namn inte skriver över varandra.

Välj en kolumn med högst 500 grupper. Om ett unikt ordernummer skapar för många filer kan du prova region eller avdelning. För befintliga bladflikar använder du [uppdelning av Excel-arbetsbok](../excel-workbook-splitter/). För delar med fast storlek använder du [CSV-uppdelaren](../csv-splitter/).

## Vad de nya arbetsböckerna innehåller

Varje fil innehåller de valda raderna med sparade värden och talformat. Formler, länkar, kommentarer, visuella format och diagram utelämnas. Om formler saknar sparade resultat kan du beräkna om och spara arbetsboken i Excel. Ta bort cellsammanslagningar före uppdelningen.

**Dolda och filtrerade rader samt dolda kolumner tas med och blir synliga.** Ta bort känsliga kolumner och kontrollera de exporterade filerna innan du delar dem. Dolda blad hoppas över.
