## Öppna en Anki-kortlek i ett kalkylblad

Välj en **Anki-kortlek (.apkg)** för att förhandsgranska noterna. Ladda ner CSV-filen och importera den i Excel, Google Kalkylark eller LibreOffice Calc. Välj UTF-8 som teckenkodning och kommatecken som avgränsare. Välj textformat för kolumnerna vid importen så att inledande nollor bevaras och värden inte automatiskt omvandlas till datum.

Som standard hämtar verktyget läsbar text ur HTML-koden. Till exempel blir `<b>Paris</b>` bara **Paris**. Välj **Behåll ursprunglig HTML** för att behålla den sparade HTML-koden. Oavsett vilket alternativ du väljer öppnar verktyget inga externa länkar och laddar inte ner några bilder.

## Varför kan det finnas färre rader än kort?

Anki lagrar information i noter och skapar kort med hjälp av mallar. En not med **Paris** och **Frankrike** kan ge två kort så att du kan öva åt båda hållen. Noten tar ändå bara upp en rad i CSV-filen.

Kolumnerna heter `Field 1`, `Field 2` och så vidare i den ordning fälten har sparats. Sist kommer `Tags`. De två första fälten är ofta fram- och baksidan, men anpassade nottyper kan ha andra fält. Kortare rader fylls ut med tomma celler. Etiketterna skiljs åt med mellanslag. Markeringar för lucktext finns kvar i texten. Verktyget lägger till en apostrof före cellinnehåll som kalkylprogrammet kan tolka som en formel.

## Vad ingår i CSV-filen?

Verktyget läser både nya och äldre kortlekspaket. Mediefiler, kortmallar, kortens tillhörighet till olika kortlekar och repetitionshistorik utelämnas. Hänvisningar till mediefiler, till exempel namn på ljudfiler, kan finnas kvar i fälten. Spara den ursprungliga kortleken som säkerhetskopia.

Filen får vara högst 200 MiB och innehålla högst 50 000 noter. Den uppackade databasen får vara högst 32 MiB. Även enskilda stora noter och tabeller med väldigt många kolumner kan överskrida gränserna. Exportera vid behov en mindre kortlek i taget utan mediefiler.

Använd [CSV-redigeraren](../csv-editor/) för att byta namn på kolumner eller [konvertera CSV till Anki](../csv-to-anki-converter/) för att skapa en ny kortlek med dubbelsidiga kort.
