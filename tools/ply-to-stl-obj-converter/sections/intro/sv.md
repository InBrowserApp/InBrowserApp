## Konvertera PLY till STL eller OBJ

Välj **Öppna PLY-fil** eller släpp en `.ply`-fil i ASCII- eller binärformat i konverteraren. Välj STL eller OBJ under **Utdataformat** och ladda ner den konverterade filen. Välj **Prova ett exempel** för att konvertera en liten ramp av polygonytor. Du kan byta utdataformat och fortsätta använda samma källfil. Konverteringen sker lokalt i webbläsaren.

## Välj utdataformat för din modell

Använd STL för ett ytnät som du vill öppna i ett slicerprogram. Konverteraren delar upp polygonytor i trianglar och skapar en binär STL-fil. Har du ett punktmoln utan ytor kan du välja OBJ för att behålla punkterna och öppna filen i en OBJ-visare som stöder punktdata. Om du vill skapa ett utskrivbart nät från ett punktmoln behöver du först rekonstruera ytan med ett verktyg för det.

## Vad händer med skala, normaler och färger?

Båda formaten behåller källfilens axlar och koordinatenheter. Om PLY-filen använder millimeter väljer du millimeter när du importerar resultatet i nästa program. STL använder koordinater med enkel precision och lagrar ytorna och deras normaler. OBJ lagrar ytgeometrin och de hörnnormaler som finns i PLY-filen. Båda exporterna innehåller geometri. Använd [PLY-visaren](../ply-viewer/) för att granska färgerna i originalfilen.
