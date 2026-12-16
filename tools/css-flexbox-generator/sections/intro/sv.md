## Centrera element med CSS Flexbox

Välj det centrerade exemplet och kopiera CSS-koden. Ge föräldraelementet klassen `.container` eller ersätt selektorn med din egen. Dess direkta barn blir flexobjekt. För att centrera ett inloggningsformulär lodrätt kan du ge föräldern extra höjd, till exempel `min-height: 100dvh` för hela skärmen.

Med `flex-direction: row` i vågrät skrivriktning fördelar `justify-content` utrymmet vågrätt och `align-items` placerar objekten lodrätt. Byt till `column` så byter axlarna plats. Radens början följer dokumentets textriktning. Att vända en rad ändrar den visuella ordningen men tangentbordsnavigeringen följer dokumentordningen.

## Fördela ett verktygsfält eller radbryt taggar

För ett verktygsfält med två grupper skjuter `space-between` dem till varsin ände när utrymme finns. Ett `gap` på 12px håller minst 12 pixlar mellan intilliggande objekt. Det lägger inte till någon inre marginal runt behållaren. Om barnen växer och fyller hela utrymmet kanske en ändring av `justify-content` inte ger någon synlig effekt.

Prova exemplet med radbrytning och ändra antalet objekt. Med `flex-wrap: wrap` flyttas objekt till en ny rad när de inte längre får plats. Använd `align-content` för att placera raderna som en grupp när det finns extra utrymme tvärs över raderna. Det har ingen effekt med `nowrap`.

Varje flexrad fördelar utrymmet oberoende. Om kort måste ligga i linje i kolumner över flera rader, prova [CSS Grid-generatorn](/sv/tools/css-grid-generator/).
