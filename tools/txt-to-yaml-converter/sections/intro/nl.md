## Een tekstkolom omzetten in een YAML-lijst

Plak een kolom met namen, productcodes of testgegevens, of open een UTF-8-TXT-bestand. De standaardmodus maakt een YAML-reeks met één tekenreeks per niet-lege regel. De volgorde, dubbele items en spaties in elke regel blijven behouden, ook aan beide uiteinden.

Plak bijvoorbeeld deze drie regels.

```text
001
true
North: blue
```

Een YAML-lezer ziet drie tekenreeksen, gelijk aan `["001", "true", "North: blue"]`. De converter voegt waar nodig aanhalingstekens toe, zodat voorloopnullen behouden blijven, `true` tekst blijft en de dubbele punt geen sleutel maakt. Je kunt het resultaat naar een configuratiebestand kopiëren of als `.yaml` downloaden.

## Een bericht of sjabloon bij elkaar houden

Kies de optie voor één tekenreeks voor een e-mailsjabloon, releaseopmerkingen of een alinea. De volledige invoer wordt één YAML-waarde. Lege regels en de laatste regelafbreking zijn van belang. In beide modi worden Windows-regelafsluitingen en die van oudere Macs genormaliseerd naar LF.

## Wat als mijn tekst al sleutels bevat?

Deze tool behandelt elke regel als gegevens. Hij leidt geen configuratiestructuur af uit leestekens. Gebruik de [JSON naar YAML-converter](/nl/tools/json-to-yaml-converter/), de [TOML naar YAML-converter](/nl/tools/toml-to-yaml-converter/) of de [.env-converter](/nl/tools/env-converter/) om bestaande sleutels en waarden te behouden.
