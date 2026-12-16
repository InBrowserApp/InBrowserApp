## Rond de hoeken van een kaart of knop af

Begin met een voorinstelling en versleep een schuifregelaar of selecteer hem en gebruik de pijltjestoetsen. Ontkoppel de hoeken om ze afzonderlijk te bewerken. Het voorbeeld gebruikt dezelfde `border-radius`-waarde die je kopieert. Plak de declaratie in een CSS-regel voor je element. Een zichtbare rand is optioneel.

Gebruik `24px` voor een vaste straal. Gebruik voor een pilvormige knop een pixelstraal van minstens de helft van de knophoogte. Bij een knop die breder is dan hoog verkleint de browser te grote stralen totdat de uiteinden halve cirkels vormen. Daarentegen maakt `50%` een ellips op een rechthoek en een cirkel op een vierkant.

## Zo lees je de verkorte border-radius-notatie

Vier waarden lopen met de klok mee vanaf linksboven, ongeacht de tekstrichting. De generator kort herhaalde waarden waar mogelijk in.

- `border-radius: 24px;` rondt alle vier hoeken gelijk af.
- `border-radius: 40px 0;` rondt linksboven en rechtsonder af en laat de andere hoeken recht.
- `border-radius: 8px 16px 24px;` gebruikt 16 pixels voor zowel rechtsboven als linksonder.

## Wanneer gebruik je een schuine streep?

Scheid de horizontale en verticale stralen voor elliptische hoeken. In `border-radius: 30% / 15%;` beslaat elke kromming 30% van de breedte en 15% van de hoogte van het vak. Aan beide kanten van de schuine streep geldt dezelfde hoekvolgorde. Bij het wisselen van eenheid blijven de getallen gelijk, maar verandert hun betekenis.

Als twee krommingen langs een rand zouden overlappen, verkleint de browser alle stralen met dezelfde factor. Controleer de vorm op de werkelijke afmetingen van je element, vooral bij percentages. Gebruik voor dezelfde kaart de [CSS-box-shadowgenerator](/nl/tools/css-box-shadow-generator/) of [CSS-verloopgenerator](/nl/tools/css-gradient-generator/).
