## Vaste regeleinden invoegen op basis van het aantal tekens

Plak platte tekst en kies het aantal tekens per regel. De **vaste regeleinden** blijven staan als je de tekst kopieert of downloadt als UTF-8-bestand. Op smalle schermen kun je horizontaal scrollen. Elke zichtbare regel komt zo overeen met één regel van de uitvoer.

Probeer 72 tekens voor de hoofdtekst van een Git-commitbericht, 78 voor een e-mail in platte tekst of 80 voor een README. Dat zijn richtwaarden. De teller gebruikt zichtbare tekens (grafeemclusters). Een letter met accent of een familie-emoji kan ondanks meerdere codepunten als één teken tellen. Een breed teken kan in een terminal twee kolommen innemen.

## Waar wordt een regel afgebroken?

Bij een limiet van 9 tekens wordt `one two three` verdeeld over twee regels, met `one two` op de eerste en `three` op de tweede. De tekst wordt bij voorkeur afgebroken bij spaties of tabs. Die verdwijnen aan het begin en einde van elke regel. Een reeks spaties en tabs wordt één spatie. Daardoor kunnen inspringingen in broncode en uitgelijnde tabellen veranderen.

Bestaande regeleinden blijven standaard behouden. Bij tekst uit een pdf kun je eerst de regels van elke alinea samenvoegen. Elk los regeleinde wordt een spatie en lege regels tussen alinea’s blijven staan.

Schakel het splitsen van woorden uit om een lange URL of identificatiecode op een eigen regel te houden. Die regel kan de limiet overschrijden. Wil je alleen [regeleinden verwijderen](../remove-line-breaks/), gebruik dan de tool daarvoor. Voor een lang bericht in delen kun je de [tekst splitsen](../text-splitter/).
