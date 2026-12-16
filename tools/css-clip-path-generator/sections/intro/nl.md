## Zo maak je een CSS-uitknippad

Kies een beginvorm en versleep de genummerde punten. Selecteer een punt om de X- en Y-coördinaten met de schuifregelaars aan te passen, of focus een punt en druk op een pijltjestoets om het één procentpunt te verplaatsen. Kies dezelfde beginvorm opnieuw om deze te resetten.

**Punt toevoegen** plaatst een nieuw punt halverwege naar het volgende punt, ook op de sluitrand van het laatste naar het eerste punt. Verplaats het voor een inkeping of nieuwe hoek. **Punt verwijderen** verwijdert het geselecteerde punt totdat er drie overblijven. Gebruik de puntkiezer om overlappende punten te bereiken.

## Zo werken polygooncoördinaten

Kopieer de declaratie naar een CSS-regel voor een afbeelding, banner of ander element. Deze driehoek heeft bijvoorbeeld een punt in het midden van de bovenrand en een basis langs de onderrand:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Elk paar geeft de horizontale afstand vanaf links en de verticale afstand vanaf boven. De browser verbindt de punten op volgorde en sluit de polygoon. Als randen elkaar kruisen, plaats de punten dan terug in de volgorde van de omtrek. Percentages schalen mee met de breedte en hoogte van het element, zodat een vierkant voorbeeld op een brede banner wordt uitgerekt.

Uitknippen verbergt het gebied buiten de polygoon, inclusief eventuele tekst daar. Het oorspronkelijke rechthoekige vak neemt nog steeds ruimte in de layout in. Gebruik voor afgeronde hoeken de [CSS-border-radiusgenerator](/nl/tools/css-border-radius-generator/). Gebruik de [CSS-verloopgenerator](/nl/tools/css-gradient-generator/) om de vorm met een kleurverloop te vullen.
