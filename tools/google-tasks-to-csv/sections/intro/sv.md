## Exportera Google Tasks till Excel eller Google Kalkylark

Avmarkera alla produkter i [Google Takeout](https://takeout.google.com/), välj Google Tasks och skapa en export. Ladda ned och packa upp arkivet. Öppna sedan `Tasks.json` från mappen Tasks här. Kontrollera förhandsvisningen och ladda ned CSV-filen. Konverteringen sker i webbläsaren utan åtkomst till ditt Google-konto.

## Så visas listor och deluppgifter i kalkylarket

Varje uppgift får en egen rad i samma ordning som i filen. Om ”Boka lokal” är en deluppgift till ”Planera en workshop” visas båda i kalkylarket. På raden för deluppgiften står ”Planera en workshop” i kolumnen `Parent task`. Huvuduppgiftens id matchas bara mot uppgifter i samma lista. Om huvuduppgiften saknas eller dess id inte är unikt lämnas huvuduppgiftens titel tom. Dess id exporteras ändå.

CSV-filen har engelska kolumnrubriker och behåller statuskoder som `needsAction` och `completed`. Slutförda uppgifter ingår, liksom eventuella borttagna och dolda poster. Filtrera på kolumnerna `Deleted` och `Hidden` för att utesluta borttagna och dolda poster. Poster som saknar både titel, anteckningar och id hoppas över.

## Förfallodatum och planerad start

Förfallodatumet och den planerade starten kan skilja sig åt. CSV-filen har separata kolumner för `Due` och `Scheduled start`. Om en starttid är markerad som aktuell används den, annars används den första tillgängliga starttiden. Datumuppgifterna behåller sina ursprungliga tidszoner. Filen är en ögonblicksbild och återskapar inga återkommande påminnelser.

Importera CSV-filen som UTF-8 och välj textformat för kolumner med id och datum för att undvika automatiska ändringar. Möjliga formler får en apostrof i början. Granska privata anteckningar i [CSV-redigeraren](/sv/tools/csv-editor/) innan du delar filen eller [konvertera CSV till XLSX](/sv/tools/csv-to-xlsx-converter/) för att skapa en Excel-arbetsbok.
