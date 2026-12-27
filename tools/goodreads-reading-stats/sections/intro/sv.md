## Ditt läsår i böcker

Välj **Export Library** på [Goodreads exportsida](https://www.goodreads.com/review/import). När nedladdningen är klar sparar du `goodreads_library_export.csv` och öppnar filen här. Använd originalfilen så att ett kalkylprogram inte ändrar datumen. Dina recensioner och privata anteckningar stannar i webbläsaren.

Jämför antalet böcker mellan år och välj sedan ett år för att se alla tolv månader, även månader utan utlästa böcker. Kopiera sammanfattningen till en läsdagbok eller använd [läsplansräknaren](/sv/tools/reading-plan-calculator/) för att planera nästa bok.

## Vilka böcker räknas?

Varje rad med `read` i `Exclusive Shelf` räknas en gång, även om `Read Count` är högre. Exporten innehåller inte ett separat datum för varje omläsning. En bok med saknat eller ogiltigt `Date Read` räknas i totalsumman och visas under **Inget slutdatum**. Datumet då du lade till boken i biblioteket kan ligga flera år tidigare och används aldrig som ersättning.

Om du till exempel läste ut två böcker i januari och en tredje saknar datum är totalsumman tre. Januari visar två. Kontrollera datumen i [CSV-redigeraren](/sv/tools/csv-editor/) om ett år verkar ofullständigt.

## Så räknas sidor, betyg och författare

Sidantalet summerar positiva heltal från `Number of Pages`. Om de tre böckerna har 240, 310 respektive ett okänt antal sidor blir summan **550 sidor från två böcker**. Genomsnittet använder `My Rating` från 1 till 5. Betygen 5, 4 och 0 ger **4,5 av 5**, eftersom noll betyder att boken inte är betygsatt.

Författarlistan visar upp till fem namn från `Author`, sorterade efter antal lästa böcker. Olika stavningar räknas separat. Medförfattare som bara anges i `Additional Authors` ingår inte.
