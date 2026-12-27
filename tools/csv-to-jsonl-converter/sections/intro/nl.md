## CSV naar JSON Lines converteren

Plak een bereik uit een spreadsheet of open een CSV- of TSV-bestand in UTF-8. Controleer het herkende scheidingsteken in de voorvertoning. Standaard levert de eerste rij de JSON-sleutels. Elke kop moet uniek en niet leeg zijn. Begint het bestand met gegevens, schakel dan de optie voor de eerste rij uit om sleutels zoals `column1` en `column2` te maken.

Elk gegevensrecord wordt een afzonderlijk JSON-object. Lege regels worden overgeslagen en lege cellen blijven lege tekenreeksen. Zet velden met een scheidingsteken of regeleinde tussen aanhalingstekens. Een regeleinde binnen zo’n veld wordt bijvoorbeeld `\n`, zodat het object op één regel blijft. De conversie gebeurt lokaal in je browser.

## Voorbeeld met een productcode

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Als waardeherkenning aanstaat, worden de aantallen getallen. Door de voorloopnul blijft elke productcode tekst.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Laat herkenning uit voor rekeningnummers en andere identificatiecodes. Standaard is elke waarde een tekenreeks. Herkenning herkent JSON-getallen en de kleineletterlijke waarden `true`, `false` en `null`, ook in CSV-velden tussen aanhalingstekens. De converter schrijft getallen rechtstreeks, maar sommige lezers ronden grote gehele getallen af. Datums, decimale komma’s en waarden met spaties eromheen blijven tekst.

## Wanneer JSONL of NDJSON gebruiken

[JSON Lines](https://jsonlines.org/) en NDJSON scheiden records met een regeleinde. Batchimports zoals BigQuery kunnen één object tegelijk lezen. Het gedownloade UTF-8-bestand heeft geen bytevolgordemarkering en eindigt met een regeleinde. Kopiëren en downloaden omvatten alle records, ook als de voorvertoning is ingekort.

Gebruik de [JSONL-viewer](../jsonl-viewer/) om afzonderlijke records te bekijken. Kies [CSV naar JSON](../csv-to-json-converter/) voor een API die één array verwacht. Gebruik [JSONL naar CSV](../jsonl-to-csv-converter/) om records terug te brengen naar een spreadsheet.
