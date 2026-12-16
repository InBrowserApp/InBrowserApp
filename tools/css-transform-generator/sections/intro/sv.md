## Så skapar du en CSS-transformation

Dra ett reglage eller använd piltangenterna för små ändringar. Välj en vridpunkt i rutnätet med nio punkter och kopiera deklarationerna till en CSS-regel. Förhandsvisningen zoomar ut vid behov så att den ursprungliga och den transformerade rutan syns. Denna zoom är skild från skalan i din CSS.

Dessa deklarationer flyttar till exempel ett kort 24 pixlar åt höger och roterar det 15 grader runt det övre vänstra hörnet.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Varför spelar transformationsordningen roll?

Generatorn skriver funktioner i en fast ordning och utelämnar dem som inte har effekt. För att följa en punkt på elementet börjar du från höger med `scale()`, `skewY()`, `skewX()`, `rotate()` och sedan `translate()`. När förflyttningen kommer sist i denna beräkning följer vågrät och lodrät rörelse sidans axlar. Om rotation och förflyttning byter plats kan slutpositionen ändras.

## Hur fungerar transformationsursprunget?

Standardvärdet för `transform-origin` är `50% 50%` för en HTML-ruta. Den första procentsatsen mäts från vänsterkanten och den andra från toppen. Välj ett hörn för att rotera elementet som en gångjärnsförsedd panel. Att ändra ursprunget har ingen synlig effekt på enbart förflyttning.

En transformation ändrar hur elementet ritas. Omgivande element använder fortfarande dess ursprungliga plats i layouten. För en mjuk övergång mellan två tillstånd kan du prova [CSS cubic Bézier-generatorn](/sv/tools/css-cubic-bezier-generator/).
