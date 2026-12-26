## Konverter JSON til en assosiativ PHP-array

Lim inn et JSON-objekt eller en array, eller åpne en UTF-8 JSON-fil. Konverteringen skjer i nettleseren. **Kopier array** gir et uttrykk du kan lime inn etter en tilordning som `$data =`. Legg til semikolon for å avslutte setningen. Den genererte koden inneholder de faktiske verdiene, så se etter private data før du deler den.

For eksempel gir `{"id":"007","roles":["editor"],"active":true}` denne PHP-arrayen.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Last inn en konfigurasjonsfil eller testdata

Velg **Last ned .php** for å lagre `data.php`. Filen starter med `<?php` og returnerer arrayen. Kontroller filen, legg den ved siden av skriptet og last den med `$data = require __DIR__ . '/data.php';`. For et direkte API-svar kan du i stedet dekode JSON under kjøring med `json_decode($json, true)`.

## Slik håndterer PHP nøkler og tall

JSON-objekter blir assosiative arrayer, og lister bruker indekser fra null. Både `{}` og `[]` blir `[]`. PHP konverterer en nøkkel som `"8"` til heltallet `8`, men beholder `"08"` som en streng. Ved ny koding til JSON kan et objekt med påfølgende heltallsnøkler bli en liste.

Resultatet er beregnet på 64-biters PHP 7 eller nyere. ID-er i anførselstegn beholder innledende nuller. Desimal- og eksponentverdier bruker flyttall og kan avrundes. Dollartegn, anførselstegn og omvendte skråstreker escapes i strenger. Undersøk inndata med [JSON-formatereren](../json-formatter/) eller [konverter JSON til SQL INSERT-setninger](../json-to-sql-insert-converter/) for testdata.
