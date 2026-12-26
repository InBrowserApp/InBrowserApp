## Konvertera JSON till en associativ PHP-array

Klistra in ett JSON-objekt eller en array, eller öppna en UTF-8 JSON-fil. Konverteringen sker i webbläsaren. **Kopiera array** ger ett uttryck att klistra in efter en tilldelning som `$data =`. Lägg till semikolon för att avsluta satsen. Den genererade koden innehåller de faktiska värdena, så kontrollera om den innehåller privata data innan du delar den.

Till exempel ger `{"id":"007","roles":["editor"],"active":true}` denna PHP-array.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Ladda en konfigurationsfil eller testdata

Välj **Ladda ner .php** för att spara `data.php`. Filen börjar med `<?php` och returnerar arrayen. Granska filen, placera den bredvid ditt skript och ladda den med `$data = require __DIR__ . '/data.php';`. För ett API-svar i realtid kan du i stället avkoda JSON under körning med `json_decode($json, true)`.

## Så hanterar PHP nycklar och tal

JSON-objekt blir associativa arrayer och listor använder index från noll. Både `{}` och `[]` blir `[]`. PHP omvandlar en nyckel som `"8"` till heltalet `8`, men behåller `"08"` som en sträng. Vid återkodning till JSON kan ett objekt med på varandra följande heltalsnycklar bli en lista.

Utdata är avsedda för 64-bitars PHP 7 eller senare. ID:n inom citattecken behåller inledande nollor. Decimal- och exponentvärden använder flyttal och kan avrundas. Dollartecken, citattecken och bakåtsnedstreck escape-kodas i strängar. Granska indata med [JSON-formateraren](../json-formatter/) eller [konvertera JSON till SQL INSERT-satser](../json-to-sql-insert-converter/) för testdata.
