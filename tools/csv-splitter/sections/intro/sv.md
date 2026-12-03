## Så delar du upp en CSV-fil efter antal rader

Dela upp CSV-filen om programmet du importerar till har en gräns för hur många rader varje fil får innehålla. Välj eller släpp en CSV-fil, ange gränsen under **Datarader per fil** och välj **Dela upp CSV**. Ladda ner ZIP-filen och packa upp den. Importera sedan de numrerade CSV-filerna i ordning.

## Exempel med 2 500 datarader

Ange 1 000 som gräns för att dela upp `orders.csv` i `orders-part-1.csv`, `orders-part-2.csv` och `orders-part-3.csv`. Delarna innehåller 1 000, 1 000 respektive 500 datarader. Varje del innehåller också den ursprungliga rubrikraden, så att du kan importera filerna var för sig. Om importprogrammet räknar med rubrikraden drar du av en rad från gränsen innan du delar upp filen.

## Rubrikrader, flerradiga celler och filformat

Den första CSV-posten är rubrikraden. Tomma rader och radbrytningar i fält som omges av citattecken tolkas enligt CSV-reglerna. En leveransadress eller anteckning med flera rader i ett sådant fält stannar på samma datarad. Värden som `00123` bevaras som text, även om ett kalkylprogram senare visar dem som tal.

Verktyget behåller källfilens avgränsare och teckenkodning för UTF-8-filer och för UTF-16-filer med byteordningsmärke (BOM). CSV-filen bearbetas och ZIP-filen skapas i webbläsaren. Använd [CSV-redigeraren](../csv-editor/) för att granska kolumnrubrikerna eller filens innehåll innan du delar upp den. Med [Sammanfoga CSV-filer efter kolumn](../join-csv-files/) kan du kombinera tabeller genom att matcha värdena i en kolumn.
