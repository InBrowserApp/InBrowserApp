## Dubbele bestanden in een map zoeken

Kies **Map kiezen** om een map en de submappen te doorzoeken. Probeer het met een downloadmap, geëxporteerde foto’s of een oude back-up. Het rapport groepeert bestanden met identieke inhoud en toont het pad van elke kopie. Gebruik **Paden kopiëren** om de lijst per groep te bewaren terwijl je de bestanden in je bestandsbeheerder bekijkt. De scan draait in je browser en de bestanden blijven op je apparaat.

## Hoe worden dubbele bestanden gevonden?

Bestanden met dezelfde grootte zijn kandidaten. De tool leest elke kandidaat in blokken en vergelijkt de SHA-256-controlesom met die van de andere kandidaten van dezelfde grootte. Zo staan `Downloads/photos/beach.jpg` en `Downloads/backup/beach-copy.jpg` in dezelfde groep als hun bytes identiek zijn. Een verkleinde foto, een bewerkt document of een bestand met alleen dezelfde naam kan een andere inhoud hebben.

## Wat betekent de grootte van extra kopieën?

De tool telt de bestanden die je zou kunnen verwijderen als je één kopie per groep bewaart. Een groep met drie kopieën van een bestand van 4 MiB heeft twee extra kopieën van samen 8 MiB. Groepen met de grootste extra kopieën staan bovenaan. Kies welk pad je bewaart op basis van waar je het bestand gebruikt. Verplaatsen en verwijderen doe je in je bestandsbeheerder.
