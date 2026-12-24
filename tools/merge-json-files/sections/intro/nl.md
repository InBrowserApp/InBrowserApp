## JSON-bestanden op volgorde combineren

Kies twee of meer UTF-8 JSON-bestanden. Elk bestand moet één volledige JSON-waarde bevatten. Verplaats bestanden of sorteer op bestandsnaam zodat `part2.json` vóór `part10.json` staat. Controleer het voorbeeld en kopieer het resultaat of download `merged.json`. De verwerking gebeurt in je browser.

## Arrays en geneste objecten samenvoegen

Voor afzonderlijke pagina’s van een API-respons levert het samenvoegen van `[1, 2]` en `[2, 3]` de array `[1, 2, 2, 3]` op. Volgorde en duplicaten blijven behouden. Hetzelfde geldt voor arrays binnen objecten.

Configuratieobjecten worden sleutel voor sleutel samengevoegd. De combinatie van `{"ui":{"theme":"light","size":12}}` en `{"ui":{"theme":"dark"}}` behoudt `size` op 12 en wijzigt `theme` in `"dark"`. Zijn overeenkomende waarden niet beide arrays of beide objecten, dan wint de latere waarde. Ook `null` vervangt de eerdere waarde in plaats van de sleutel te verwijderen. Controleer het aantal vervangingen vóór het downloaden.

## Elk document apart houden

Kies **één array-element per bestand** om elke hoofdwaarde intact te houden, inclusief strings, getallen en gemengde typen. Zo worden `[1, 2]` en `[3]` samen `[[1, 2], [3]]`. Grote numerieke ID’s behouden hun cijfers.

Gebruik voor een bestand met één JSON-waarde per regel eerst de [JSON- en JSONL-converter](/nl/tools/json-jsonl-converter/). Gebruik de [JSON-vergelijker](/nl/tools/json-diff-path/) om twee versies te vergelijken.
