## Zo genereer je een CSS-transformatie

Versleep een schuifregelaar of gebruik de pijltjestoetsen voor kleine wijzigingen. Kies een draaipunt in het raster van negen punten en kopieer de declaraties naar een CSS-regel. Het voorbeeld zoomt zo nodig uit om het oorspronkelijke en getransformeerde vak zichtbaar te houden. Deze zoom staat los van de schaal in je CSS.

Deze declaraties verplaatsen bijvoorbeeld een kaart 24 pixels naar rechts en draaien haar 15 graden rond de linkerbovenhoek.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Waarom is de volgorde van transformaties belangrijk?

De generator schrijft functies in een vaste volgorde en laat functies zonder effect weg. Om een punt op het element te volgen begin je rechts met `scale()`, `skewY()`, `skewX()`, `rotate()` en daarna `translate()`. Door de verplaatsing in deze berekening als laatste toe te passen blijven horizontale en verticale beweging uitgelijnd met de pagina-assen. Het verwisselen van rotatie en verplaatsing kan de eindpositie veranderen.

## Hoe werkt het transformatiepunt?

De standaardwaarde van `transform-origin` is `50% 50%` voor een HTML-vak. Het eerste percentage meet vanaf de linkerrand en het tweede vanaf de bovenkant. Kies een hoek om het element als een scharnierend paneel te draaien. Het wijzigen van het punt heeft geen zichtbaar effect bij alleen verplaatsing.

Een transformatie verandert hoe het element wordt getekend. Omliggende elementen gebruiken nog steeds de oorspronkelijke ruimte in de layout. Gebruik de [CSS cubic Bézier-generator](/nl/tools/css-cubic-bezier-generator/) voor een vloeiende overgang tussen twee toestanden.
