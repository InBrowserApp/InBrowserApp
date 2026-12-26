## Een herhalende CSS-achtergrond maken

Kies een patroon en pas de afstand aan. Wijzig bij stippen de diameter en bij een raster of strepen de lijndikte. Gebruik de kleurvakjes of plak hexkleuren. Kopieer de CSS en plaats de declaratie in een regel zoals `.card { … }`.

Kies bijvoorbeeld Raster, stel de afstand in op 24 px en de lijndikte op 1 px. Het resultaat lijkt op ruitjespapier, met elke 24 CSS-pixels een lijn in beide richtingen. Verdubbel je de afstand naar 48 px, dan blijven de lijnen even dun.

## Hoe herhalen de patronen zich?

Een radiaal kleurverloop maakt een stip. Verspringende stippen gebruiken twee verschoven lagen. Twee loodrechte lineaire kleurverlopen vormen een raster. Strepen herhalen zich langs de as van het kleurverloop; de hoek wijzigen verandert dus ook de richting. Een dambord gebruikt een conisch kleurverloop met vier kwadranten. Een vierkant van 16 px heeft een tegel van 32 × 32 px nodig om beide kleuren te herhalen.

De browser tekent deze patronen zonder een afbeelding te downloaden. De verkorte eigenschap `background` vervangt eerdere achtergrondinstellingen van hetzelfde element. Probeer voor een geleidelijke kleurovergang de [CSS-kleurverloopgenerator](../css-gradient-generator/).

## Kan ik het patroon over een foto plaatsen?

Kies een transparante achtergrond om de tussenruimtes transparant te houden. Het voorbeeld toont het patroon op lichte en donkere vlakken. Alleen het patroon komt in de CSS. Wil je een bestaande foto behouden, plaats het patroon dan op een afzonderlijk element erboven.

Gebruik de [kleurkiezer](../color-picker/) om een merkkleur te vinden. [Controleer het contrast](../color-contrast-checker/) met beide kleuren voor tekst op een patroon. Een effen vlak achter de tekst kan helpen als een kleur te veel op de tekstkleur lijkt.
