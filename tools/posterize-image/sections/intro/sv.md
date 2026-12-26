## Så får du en affischeffekt på ett foto

Välj en PNG-, JPEG- eller WebP-bild eller prova exemplet. Börja med **4 nivåer per kanal** för en affisch eller en förlaga att måla efter. Prova 2 för tydliga former eller 8 för mer detaljer i ansikten. Jämför med originalet i verklig storlek före nedladdningen.

## Hur många färger får bilden?

Värdena för rött, grönt och blått avrundas var för sig till närmaste nivå. Med 4 nivåer kan varje kanal ha värdet 0, 85, 170 eller 255. Exempel på en RGB-pixel: `(60, 150, 220)` → `(85, 170, 255)`. För ogenomskinliga pixlar ger 4 nivåer per kanal **upp till 64 RGB-färger** och 2 nivåer upp till 8 färger.

Prova [dithering i svartvitt](../image-dithering/) för ett prickmönster. För att få redigerbara banor kan du [vektorisera bilden](../image-vectorizer/).

PNG-filen behåller bildens pixelmått och genomskinlighet. För halvgenomskinliga pixlar kan avrundning i webbläsaren ändra RGB-värdena något. Alfavärdet är oförändrat.
