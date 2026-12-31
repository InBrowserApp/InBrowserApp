## Skapa en födelsedagskalender från dina kontakter

Exportera adressboken som en **vCard-fil (.vcf)**. Öppna filen här och gå igenom födelsedagarna i datumordning. Avmarkera de kontakter du vill utelämna och ladda ner ICS-filen. För varje markerad kontakt skapas en årlig heldagshändelse. Du står fortfarande som ledig i kalendern.

Om Alex till exempel fyller år den 5 mars visas en händelse den 5 mars varje år. Kalendern innehåller bara visningsnamnet samt dagen och månaden då personen föddes. Födelseår, ålder, telefonnummer, e-postadresser och anteckningar utelämnas.

## Vilka födelsedagar känns igen?

Verktyget läser det första fältet **BDAY** för varje kontakt. Det stöder datum som `1990-03-05` och `19900305` samt datum utan årtal som `--0305` eller `--03-05`. Om visningsnamnet saknas används för- och efternamn. Kontakter utan namn eller giltigt födelsedatum hoppas över. Dubbletter behålls som separata kontaktkort.

Serien börjar under innevarande kalenderår. För den 29 februari börjar serien i år om det är skottår, annars nästa skottår. Händelsen upprepas bara under skottår och flyttas aldrig till den 28 februari eller den 1 mars.

## Importera födelsedagar till kalendern

Importera den nedladdade filen till Google Kalender, Apple Kalender eller Outlook. Med en separat födelsedagskalender kan du lättare byta ut listan senare. Om du importerar filen två gånger kan du få dubbletter. Kalenderinställningarna avgör om du får notiser.

Filen är en ögonblicksbild. Om du ändrar dina kontakter senare uppdateras inte kalendern. Du kan kontrollera filen i [visaren för ICS-kalenderfiler](../ics-calendar-viewer/) eller [slå ihop VCF-filer](../vcf-merger/) före konverteringen.
