## XML-records naar spreadsheetrĳen converteren

Plak XML of open een UTF-8-bestand. De converter stelt een herhaald element voor. Controleer het pad en aantal overeenkomsten, kies een komma, puntkomma of tab en download het resultaat. De verwerking blijft in je browser.

Bij twee `<item>`-elementen binnen `<catalog>` geeft `/catalog/item` bijvoorbeeld twee rijen. Een item zoals `<item id="007"><name>Tea</name></item>` levert `item/@id` en `item/name` met waarden `007` en `Tea`. Importeer de ID-kolom als tekst om voorloopnullen te behouden.

## Hoe worden geneste XML-velden verwerkt?

- Elementnamen vormen paden gescheiden door `/`. Attributen beginnen met `@`. Naamruimteprefixen blijven behouden; declaraties worden weggelaten.
- Herhaalde velden krijgen aparte kolommen zoals `item/tag` en `item/tag[2]`. Ontbrekende waarden en lege velden verschijnen als lege cellen. Kolommen volgen de volgorde waarin velden voor het eerst voorkomen.
- Een dieper rijelement sluit bovenliggende en naastliggende elementen uit. Zo geeft `/catalog/item/tag` één rij per tag zonder item-ID.

## Wat controleer je voordat je CSV opent?

Velden met scheidingstekens, aanhalingstekens of regeleinden worden automatisch tussen aanhalingstekens gezet. Voor waarden die als spreadsheetformule kunnen werken biedt de converter een standaard ingeschakelde apostrof aan. Laat die aan voor onbekende gegevens.

CSV werkt het best voor gelijkmatige records. Het bewaart de volgorde van tekst gemengd met onderliggende elementen niet en onderscheidt ontbrekende waarden niet van lege. Gebruik voor hiërarchische gegevens [XML naar JSON](/nl/tools/xml-to-json-converter/). Bewerk de tabel in de [CSV-editor](/nl/tools/csv-editor/).
