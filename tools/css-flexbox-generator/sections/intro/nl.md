## Elementen centreren met CSS Flexbox

Kies het gecentreerde voorbeeld en kopieer de CSS. Geef het bovenliggende element de klasse `.container` of vervang de selector door je eigen selector. De directe kinderen worden flexitems. Geef het bovenliggende element extra hoogte om een aanmeldformulier verticaal te centreren, bijvoorbeeld `min-height: 100dvh` voor een volledig scherm.

Bij `flex-direction: row` in een horizontale schrijfrichting verdeelt `justify-content` de ruimte horizontaal en positioneert `align-items` items verticaal. Bij `column` wisselen de assen. Het begin van een rij volgt de tekstrichting van het document. Een rij omkeren verandert de visuele volgorde, maar toetsenbordnavigatie blijft de documentvolgorde volgen.

## Een werkbalk verdelen of tags laten teruglopen

Bij een werkbalk met twee groepen duwt `space-between` ze naar tegenoverliggende uiteinden als er ruimte is. Een `gap` van 12px houdt minimaal 12 pixels tussen aangrenzende items. Het voegt geen binnenruimte rond de container toe. Als de kinderen alle ruimte vullen, heeft een wijziging van `justify-content` mogelijk geen zichtbaar effect.

Probeer het terugloopvoorbeeld en wijzig het aantal items. Met `flex-wrap: wrap` gaan items naar een nieuwe regel als ze niet meer passen. Gebruik `align-content` om de regels als groep te plaatsen wanneer er extra ruimte dwars op de regels is. Bij `nowrap` heeft dit geen effect.

Elke flexregel verdeelt ruimte onafhankelijk. Als kaarten in meerdere rijen in kolommen moeten uitlijnen, probeer dan de [CSS Grid-generator](/nl/tools/css-grid-generator/).
