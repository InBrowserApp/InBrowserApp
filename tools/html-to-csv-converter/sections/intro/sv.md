## Hämta en tabell från en webbsida

Kopiera tabellen i webbläsaren och klistra in den i källfältet. Om urklipp innehåller HTML använder konverteraren den märkningen. Om du bara ser vanlig text, kopiera `<table>`-elementet från sidans källkod eller öppna en sparad UTF-8-kodad HTML-fil. En webbadress i sig laddar inte sidan.

Välj en tabell om det finns flera. Förhandsvisningen visar högst 10 rader. Kopiera eller ladda ner hela den valda tabellen inklusive rubrikrader. Nedladdningen innehåller ett UTF-8-byteordningsmärke som hjälper kalkylprogram att känna igen text på andra språk.

## Så blir tabellceller CSV-fält

Varje `<tr>` blir en rad. En cell med `Tea, green` följd av antalet `2` blir `"Tea, green","2"`. Dubbla citattecken inuti ett värde dubbleras. Radbrytningar från `<br>` finns kvar i det citerade fältet. Använd [CSV-redigeraren](/sv/tools/csv-editor/) för att granska eller ändra enskilda värden.

En sammanfogad cell behåller texten längst upp till vänster. Övriga positioner som täcks av `rowspan` eller `colspan` är tomma. Korta rader fylls ut med tomma fält. Nästlade tabeller listas separat och deras text tas inte med i den överordnade tabellen.

## Vad exporteras?

Konverteraren läser HTML-strukturen lokalt. Den kör inte skript, hämtar inte bilder och tillämpar inte CSS. Element med attributet `hidden` hoppas över. Länkar bidrar med sin text. Färger, formler och interaktiva kontroller återskapas inte.

Värden som liknar kalkylbladsformler får en inledande apostrof. Kontrollera opålitliga data innan du öppnar dem och importera identifierare som text för att behålla inledande nollor. För omvänd konvertering, använd [CSV till HTML-tabell](/sv/tools/csv-to-html-table-converter/).
