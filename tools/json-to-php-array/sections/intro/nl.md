## JSON omzetten naar een associatieve PHP-array

Plak een JSON-object of array, of open een UTF-8 JSON-bestand. De conversie gebeurt in je browser. **Array kopiëren** geeft een expressie die je na een toewijzing zoals `$data =` kunt plakken. Voeg een puntkomma toe om de instructie af te sluiten. De gegenereerde code bevat de werkelijke waarden; controleer op privégegevens voordat je die deelt.

Zo levert `{"id":"007","roles":["editor"],"active":true}` deze PHP-array op.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Een configuratiebestand of testgegevens laden

Kies **.php downloaden** om `data.php` op te slaan. Het bestand begint met `<?php` en retourneert de array. Controleer het bestand, plaats het naast je script en laad het met `$data = require __DIR__ . '/data.php';`. Decodeer JSON uit een live API-respons tijdens runtime met `json_decode($json, true)`.

## Hoe PHP sleutels en getallen behandelt

JSON-objecten worden associatieve arrays en lijsten gebruiken indexen vanaf nul. Zowel `{}` als `[]` wordt `[]`. PHP zet een sleutel zoals `"8"` om naar het gehele getal `8`, maar behoudt `"08"` als tekenreeks. Bij het opnieuw coderen naar JSON kan een object met opeenvolgende gehele sleutels een lijst worden.

De uitvoer is bedoeld voor 64-bits PHP 7 of later. ID’s tussen aanhalingstekens behouden voorloopnullen. Decimale en exponentiële waarden gebruiken drijvende komma en kunnen worden afgerond. Dollartekens, aanhalingstekens en backslashes worden binnen tekenreeksen geëscapet. Bekijk de invoer met de [JSON-formatter](../json-formatter/) of [converteer JSON naar SQL INSERT-instructies](../json-to-sql-insert-converter/) voor testgegevens.
