## Så skapar du ett punktraster

Öppna en stillbild i PNG, JPEG eller WebP eller prova fotot från Apollo 11. Börja med **12 px** mellan punkterna och svart på vitt för att efterlikna tidningstryck. Prova mörkblått på ljusgult för en affisch i seriestil. Tydlig kontrast lyfter fram motivet.

Välj **Faktisk storlek** innan du laddar ner bilden. I en förminskad förhandsvisning kan punkterna se grå ut eller bilda vågiga band (moaré). PNG-filen behåller originalets pixelmått. När den genomsnittliga färgtäckningen i en ruta beräknas räknas genomskinliga pixlar som noll. Rasterpunkten i samma ruta kan ändå täcka dem.

## Hur påverkar punktavståndet bilden?

På en bredd av 1 200 px ryms 100 punkter med 12 px mellanrum och 50 med 24 px. Täta punkter bevarar detaljer i ansikten och bokstäver. Glesare punkter gör rastret tydligt på håll. [Ändra bildstorleken](../image-resizer/) först om slutmåtten är givna.

Den genomsnittliga ljusstyrkan i varje ruta avgör hur långt tryckfärgen breder ut sig från mitten. Ljusa rutor visar mer papper. Vid mellangrått täcks ungefär halva rutan. Punkterna kan gå ihop i mörka skuggor och färgerna kan blandas längs kanterna.

## Punktraster eller dithering?

Rasterpunkterna ligger i ett regelbundet rutnät och varierar i storlek. [Dithering i svartvitt](../image-dithering/) fördelar svarta och vita pixlar för att återge gråtoner på monokroma skärmar. För mjuka övergångar utan punkter kan du [skapa en duotonebild](../duotone-image-generator/).

Resultatet är en ogenomskinlig PNG för grafisk formgivning. Verktyget skapar inga separata CMYK-plåtar och ställer inte in tryckpressens rastertäthet.
