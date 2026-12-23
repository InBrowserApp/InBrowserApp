## Tekstbestanden op volgorde samenvoegen

Kies twee of meer bestanden of sleep ze samen hierheen. Voeg zo nodig meer bestanden toe en verplaats afzonderlijke bestanden omhoog of omlaag. Sorteer op naam om `part2.txt` vóór `part10.txt` te plaatsen. Controleer het voorbeeld en download één UTF-8-bestand. Je originelen blijven ongewijzigd.

## Welk scheidingsteken gebruik ik?

- **Nieuwe regel** begint het volgende bestand op een nieuwe regel. Eindigt de vorige tekst al met een regeleinde, dan wordt niets extra toegevoegd. Dit werkt goed voor dagboeken of lijsten.
- **Lege regel** laat minstens één lege regel tussen onderdelen. Gebruik dit voor notities of Markdown-hoofdstukken.
- **Geen scheiding** voegt tekst direct samen. Bestanden met `sun` en `rise` worden bijvoorbeeld `sunrise`.

Schakel bestandsnaamkoppen in om de bron van elk onderdeel te herkennen. Bestaande regeleinden blijven behouden. Nieuwe gebruiken LF. Met koppen begint elke kop op een eigen regel, ook zonder scheiding.

## Tekstcodering en bestandslimieten

Voeg maximaal 100 bestanden met samen 20 MiB toe. Gebruik UTF-8 of UTF-16 met een bytevolgordemarkering (BOM). De tool verwijdert de eerste BOM van elk bestand en schrijft UTF-8 zonder BOM. Gebruik voor oudere coderingen eerst de [tekstcoderingsconverter](/nl/tools/text-encoding-converter/).

Deze tool combineert platte tekst. Gebruik [CSV-bestanden samenvoegen](/nl/tools/merge-csv-files/) om bij tabellen één koprij te behouden. Gebruik de [bestandssplitser en -samenvoeger](/nl/tools/file-splitter-joiner/) voor genummerde binaire delen.
