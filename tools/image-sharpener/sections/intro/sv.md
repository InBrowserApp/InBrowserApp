## Gör en bild skarpare

Välj en stillbild i PNG, JPEG eller WebP. Börja på 100 % och jämför originalet med den skärpta bilden. Välj **Faktisk storlek** för att granska små bokstäver, hår eller struktur. Rulla för att se olika delar av ett stort foto. Den anpassade förhandsvisningen kan dölja små ändringar.

Prova först 50 % för en något oskarp skanning. Öka styrkan tills linjerna ser tydliga ut. Minska den om ljusa konturer syns intill mörka bokstäver. Varje justering utgår från originalpixlarna. Nedladdningen använder alltid vald styrka, även när du jämför originalet.

## Vad gör en oskarp mask?

En oskarp mask subtraherar en mjukare kopia från originalet och lägger tillbaka en andel av skillnaden i varje färgkanal. Här använder den mjukare kopian ett viktat område på 3 × 3 pixlar. Vid 100 % blir ett kanalvärde på 120 med lokalt medelvärde 110 till 130. Vid 50 % blir det 125. Jämna områden förblir oförändrade.

Skärpning ökar lokal kontrast. Den kan också förstärka brus och JPEG-artefakter. Detaljer som gått förlorade genom kraftig rörelseoskärpa eller fel fokus kan inte återställas. För övergripande ljushet eller kontrast, använd [ljusstyrka och kontrast](/sv/tools/image-brightness-contrast/).

## Vad sparas?

PNG-filen behåller de avkodade måtten och transparensen. Genomskinliga grannpixlar bidrar mindre till det lokala medelvärdet, så dolda färger inte läcker in i kanter. Webbläsaren skapar en ny fil utan källans metadata. Gränsen är 12 megapixlar och 8192 pixlar per sida. För en mindre fil, [ändra bildstorlek](/sv/tools/image-resizer/) före skärpning.
