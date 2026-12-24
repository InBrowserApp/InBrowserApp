## Een JSON-bestand splitsen

Kies **Aantal records** voor batchimports of **Bestandsgrootte** voor uploadlimieten. Selecteer het bestand, stel de limiet in en download de ZIP. Pak die uit en importeer de genummerde delen op volgorde. De verwerking gebeurt in je browser. Elk deel is zelfstandig geldig.

Een JSON-bestand moet op het hoogste niveau een array bevatten. Met twee records per bestand wordt `[1, 2, 3]` opgesplitst in `[1,2]` en `[3]`. Bij 2.500 records en een limiet van 1.000 bevatten de drie bestanden **1.000**, **1.000** en **500** records. Geneste arrays en objecten blijven bij hun bovenliggende record. Grote ID’s zoals `9007199254740993` behouden alle cijfers.

## JSON-arrays en JSON Lines

Gebruik `.json` voor een array. Zet bij `.jsonl` of `.ndjson` één volledige JSON-waarde op elke regel. Lege regels worden overgeslagen. Elk uitvoerbestand behoudt het invoerformaat. Gebruik eerst de [JSON- en JSONL-converter](/nl/tools/json-jsonl-converter/) om het formaat te wijzigen.

## Zo werkt de groottelimiet

Een KB is 1.000 bytes en een MB is 1.000.000 bytes. De limiet omvat arrayhaken en komma’s of de regelafbreking na elk JSON Lines-record. Ze geldt voor elk uitgepakt bestand. Een teken kan meerdere UTF-8-bytes innemen. Verhoog de limiet als één record niet past.

Gebruik een UTF-8-bestand van maximaal **100 MiB**. Eén ZIP kan maximaal **2.000 bestanden** bevatten. Verhoog voor meer delen het aantal records of de grootte per bestand. Gebruik [JSON-bestanden samenvoegen](/nl/tools/merge-json-files/) binnen de bestands- en groottelimieten om arrays opnieuw te combineren.
