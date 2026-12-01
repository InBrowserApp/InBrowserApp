## Så konverterar du GPX till CSV

Välj en `.gpx`-fil eller släpp den i verktyget. Om filen innehåller flera punkttyper kan du exportera alla punkter eller välja spårpunkter, ruttpunkter eller waypoints. Granska de första raderna i förhandsvisningen och ladda ned hela urvalet som en CSV-fil.

## Vad varje rad innehåller

Varje rad motsvarar en GPX-punkt. Latitud och longitud anges i decimalgrader enligt WGS 84. Höjden anges i meter och tidsstämpeln behåller värdet från filen. Valfria celler lämnas tomma om GPX-punkten saknar ett värde för fältet.

## Behåll ordningen i spår och rutter

Spår- och segmentnummer anger vilket spår och segment en spårpunkt tillhör. Ruttnummer anger rutten som punkten kommer från. Punktnumren följer den ursprungliga ordningen inom segmentet, rutten eller listan över waypoints. Grupp- och punktnamn följer med när de finns i filen.

## Använd CSV-filen i ett kalkylblad eller GIS

CSV-filen använder kommatecken som avgränsare och har en rubrikrad. Öppna den i Excel, Google Kalkylark eller ett CSV-importverktyg och använd latitud och longitud som koordinatkolumner. Prova exemplet med spårpunkter, ruttpunkter och en waypoint. Konverteringen sker i webbläsaren.
