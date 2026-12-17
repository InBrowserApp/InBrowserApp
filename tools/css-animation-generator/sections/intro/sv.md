## Skapa en CSS-animation med två nyckelbilder

Välj en förinställning och anpassa start och slut var för sig. För att få ett kort att glida upp och tona in börjar du med en lodrät förskjutning på 40 px och 0 % opacitet. Avsluta med 0 px och 100 % opacitet. Positiva värden flyttar elementet åt höger eller nedåt. Vid 100 % skala behåller det sin ursprungliga storlek.

Ange varaktighet och tidsfunktion och spela sedan upp förhandsvisningen. Pausa för att granska rörelsen eller starta om för att se den från början. När du ändrar ett värde stoppas uppspelningen så att du ser den valda nyckelbilden. Med ”Återställ förinställning” får du tillbaka förinställningens ursprungliga värden.

## Lägg till animationen på ett element

Kopiera CSS-koden till din stilmall och ge ett element klassen `animated`, till exempel `<div class="animated">Hello</div>`. Regeln `@keyframes` definierar de två tillstånden. Kortformen `animation` kopplar animationen till klassen. Om du använder flera genererade animationer på samma sida ger du varje klass och varje nyckelbildsregel ett unikt namn och uppdaterar referensen i kortformen.

Så länge animationen gäller ersätter den elementets befintliga transformering och opacitet. Om elementet redan använder en transformering för layouten kan du lägga det i ett omslutande element och animera det yttre elementet. Exemplet utgår från en skrivriktning från vänster till höger. När skrivriktningen är från höger till vänster kan rotationen i CSS gå åt motsatt håll.

## Tempo, upprepning och minskad rörelse

Använd `ease-out` när ett element kommer in i bilden eller `linear` för en jämn rotation. Efter en enda uppspelning visas den sista nyckelbilden. Med ”Upprepa” hoppar animationen tillbaka till början efter varje uppspelning. Med ”Fram och tillbaka” byter rörelsen riktning varje gång. En hel tur fram och tillbaka tar alltså dubbelt så lång tid som den valda varaktigheten.

Förhandsvisningen startar bara när du väljer att spela upp den. Den kopierade klassen startar animationen automatiskt endast om villkoret `prefers-reduced-motion: no-preference` är uppfyllt. Se till att elementet fungerar även utan animation och att besökare kan pausa kontinuerliga rörelser på sidan.

Prova olika utgångspunkter för transformeringar med [CSS transform-generatorn](/sv/tools/css-transform-generator/) eller skapa en egen tidsfunktion för stilmallen med [CSS cubic Bézier-generatorn](/sv/tools/css-cubic-bezier-generator/).
