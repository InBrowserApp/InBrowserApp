## Konvertera XRechnung- och ZUGFeRD-fakturor till en enda CSV-fil

Välj eller släpp fakturafilerna samtidigt. Förhandsgranskningen visar en rad för varje faktura som gick att läsa. Välj **Ladda ner CSV** för att spara alla fakturor som lästes in, även om du bara ser de första raderna. Öppna den UTF-8-kodade CSV-filen i Excel, LibreOffice Calc eller Google Kalkylark. Om Excel lägger allt i en kolumn, importera filen som UTF-8 med kommatecken som avgränsare. Importera kolumnen med fakturanummer som text för att behålla inledande nollor.

## Vilka filer kan du använda?

XRechnung använder XML med UBL- eller CII-syntax. För ZUGFeRD 2.x och Factur-X väljer du PDF-filen med inbäddad faktura-XML eller den extraherade XML-filen. Om du har en vanlig eller skannad PDF, be avsändaren om den strukturerade fakturan. Filer som hoppades över visas med namn och orsak. Du kan ladda ner de fakturor som gick att läsa.

## Läs belopp och kreditfakturor i exporten

CSV-filen innehåller källfilens namn, fakturanummer, fakturadatum, leverantör, dokumenttyp, valuta, totalt exklusive moms, moms, totalt inklusive moms och belopp att betala. Varje belopp hämtas från motsvarande fält i fakturan. Celler där belopp saknas förblir tomma. Beloppet att betala kan skilja sig från summan inklusive moms på grund av förskottsbetalningar eller avrundning. Exporten behåller angiven valuta och beloppens tecken, även för kreditfakturor. Filtrera på valuta innan du summerar beloppen och använd dokumenttypen när du stämmer av kreditfakturor.

Filerna bearbetas i webbläsaren. Spara originalfakturorna för din bokföring. Använd [Visare för e-fakturor](/sv/tools/e-invoice-viewer/) för att granska fakturarader och betalningsuppgifter för en enskild faktura.
