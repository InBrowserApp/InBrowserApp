## Dela en CSV-fil efter storlek eller antal rader

Välj **Filstorlek** när ett uppladdningsformulär begränsar storleken på varje CSV-fil. Välj **Antal rader** när importprogrammet begränsar antalet poster. Välj **Dela upp CSV**, ladda ned ZIP-filen och packa upp de numrerade filerna innan du importerar dem i ordning.

## Dela en CSV i filer på högst 5 MB

Ställ in **Största storlek per CSV** på `5` och välj **MB**. Varje uppackad fil kan innehålla högst 5 000 000 byte. För en gräns på 500 KB väljer du **KB** och anger `500`. En KB är 1 000 byte. Gränsen gäller varje CSV-fil före komprimering, så ZIP-filen kan vara större eller mindre.

Varje del innehåller rubrikraden. Verktyget räknar de faktiska kodade byten, inklusive citattecken, radslut, eventuell byteordningsmarkering och eventuellt avgränsardirektiv. Om nästa post skulle överskrida gränsen börjar en ny fil. En lång anteckning kan göra att en del innehåller färre rader än en annan. Om en post och dess rubrikrad inte ryms i en tom del anger meddelandet dataraden och antalet byte som behövs. Höj gränsen eller redigera raden innan du försöker igen.

## Exempel med 2 500 datarader

Ange 1 000 som gräns för att dela upp `orders.csv` i `orders-part-1.csv`, `orders-part-2.csv` och `orders-part-3.csv`. Delarna innehåller 1 000, 1 000 respektive 500 datarader. Varje del innehåller också den ursprungliga rubrikraden, så att du kan importera filerna var för sig. Om importprogrammet räknar med rubrikraden drar du av en rad från gränsen innan du delar upp filen.

## Rubrikrader, flerradiga celler och filformat

Den första CSV-posten är rubrikraden. Tomma rader och radbrytningar i fält som omges av citattecken tolkas enligt CSV-reglerna. En leveransadress eller anteckning med flera rader i ett sådant fält stannar på samma datarad. Värden som `00123` bevaras som text, även om ett kalkylprogram senare visar dem som tal.

Verktyget behåller källfilens avgränsare och teckenkodning för UTF-8-filer och för UTF-16-filer med byteordningsmärke (BOM). CSV-filen bearbetas och ZIP-filen skapas i webbläsaren. Använd [CSV-redigeraren](../csv-editor/) för att kontrollera kolumnrubriker eller redigera en lång post. Använd [Sammanfoga CSV-filer](../merge-csv-files/) för att sätta ihop delarna igen och behåll filerna i nummerordning.
