## Kontrollera en EPUB före delning eller publicering

Välj en `.epub`-fil eller dra den till filväljaren för att granska struktur och innehåll i webbläsaren. Verktyget stöder EPUB 2 och EPUB 3 och kontrollerar ZIP-behållaren, paketets metadata, läsordningen, navigeringen och hänvisningar till resurser som bilder. Du kan kontrollera ett opublicerat manus utan att ladda upp e-boken.

## Läs valideringsrapporten

Börja med kritiska fel och övriga fel och gå sedan igenom varningarna. Varje meddelande har en kod och en beskrivning. Om verktyget kan fastställa platsen visas även fil, rad och kolumn. Detaljerna i meddelandena är på engelska. Om rapporten exempelvis pekar på en bildreferens i `chapter.xhtml` kan du gå direkt till kapitlet och kontrollera sökvägen till bilden.

Ladda ner hela JSON-rapporten för att dela den med en redaktör eller spara den som dokumentation. När du har gjort ändringarna i ditt e-boksverktyg väljer du **Kontrollera en annan EPUB** för att granska den uppdaterade versionen.

## Förbered en EPUB för distribution

En rapport utan fel eller varningar är en bra första kontroll. Verktyget bygger på EPUBCheck-TS, en implementation som körs i webbläsaren. Använd [W3C:s officiella EPUBCheck](https://www.w3.org/publishing/epubcheck/) för att formellt kontrollera att filen följer specifikationen och se vilka krav din distributör ställer. Valideringen gäller EPUB-formatet. Öppna boken i en [EPUB-läsare](/{guide.stem}/tools/epub-reader/) för att granska layout och läsordning. Kontrollera tillgängligheten separat.
