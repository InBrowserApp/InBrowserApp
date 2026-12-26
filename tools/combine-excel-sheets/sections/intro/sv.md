## Så kombinerar du Excel-kalkylblad

Öppna en XLSX-arbetsbok och välj de blad som ska läggas till. Kontrollera antalet rader och den första posten från varje valt blad. Aktivera källbladens namn om du vill kunna spåra varje rad till rätt blad och ladda sedan ner den kombinerade arbetsboken.

Raderna följer bladens ursprungliga ordning. Dubbletter behålls. Använd [Slå ihop Excel-filer](../merge-excel-files/) för att först kombinera separata filer. Använd [Dela upp Excel-arbetsbok](../excel-workbook-splitter/) för att dela upp en arbetsbok i separata filer.

## Vad händer om kolumnerna skiljer sig åt?

Den första icke-tomma raden i varje blad ger rubrikerna. Om januari har `ID, Item, Units` och februari har `Item, ID, Region`, får resultatet `ID, Item, Units, Region`. ID från februari hamnar under ID från januari och saknade fält lämnas tomma. Den valfria kolumnen `source_sheet` anger ursprungsbladet. Ett suffix förhindrar namnkonflikter.

Använd en tabell per blad med unika textrubriker. Inledande och avslutande blanksteg ignoreras, men `SKU` och `sku` är olika kolumner. Ta bort titelrader, dela upp sammanfogade celler och namnge kolumner utan rubrik. Tomma rader hoppas över. Avmarkera sammanfattningsblad för att undvika att summor tas med som poster.

## Vad innehåller nedladdningen?

Den nya XLSX-filen innehåller värden och talformat. Formler ersätts med sina senast sparade resultat. Beräkna och spara först filen i Excel om resultat saknas eller är inaktuella. Diagram, formatmallar, kommentarer och länkar utelämnas.

Dolda blad utesluts. **Dolda rader och kolumner på valda blad blir synliga.** Kontrollera resultatet innan du delar det. Arbetsboken bearbetas lokalt i webbläsaren.
