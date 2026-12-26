## Exportera TCX-träningsdata till Excel

Öppna en UTF-8 `.tcx`-aktivitet eller bana, kontrollera förhandsvisningen och ladda ner en UTF-8 CSV. Varje spårpunkt blir en rad i filordning. Använd varv- och spårnummer för att gruppera mätvärden. Tidsstämplarna behåller sina ursprungliga tidszonsoffset. Registreringsintervallen kan variera, så använd tidskolumnen för diagram.

## Läs mätvärdena

Endast kolumner med data visas. Ett inomhuscykelpass kan exempelvis ha `heart_rate_bpm` och `power_w` utan rutt. En tom cell betyder att mätvärdet saknas eller är ogiltigt. Registrerade 0 W förblir noll. Distans och höjd anges i meter och hastighet i meter per sekund.

Hastighet, watt och löpkadens kommer från Garmin TPX-tillägg. CSV-filen håller löpkadens separat från cykelkadens och visar det ursprungliga antalet per minut. Vissa enheter räknar dubbla steg, så 85 kan motsvara 170 steg per minut.

## Vad förblir privat?

Bearbetningen sker i webbläsaren. GPS-koordinater är avstängda som standard. CSV-filen använder engelska rubriker och decimalpunkter och utelämnar namn, anteckningar och varvsöversikter. Tider och sensormätningar kan ändå identifiera ett träningspass. Öppna [TCX-visaren](../tcx-viewer/) för att granska en rutt. Använd [FIT till CSV](../fit-to-csv-converter/) för en FIT-fil.
