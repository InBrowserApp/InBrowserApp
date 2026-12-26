## Convertire JSON in un array associativo PHP

Incolla un oggetto o array JSON, oppure apri un file JSON UTF-8. La conversione avviene nel browser. **Copia array** fornisce un’espressione da incollare dopo un’assegnazione come `$data =`. Aggiungi un punto e virgola per completare l’istruzione. Il codice generato contiene i valori effettivi: verifica la presenza di dati privati prima di condividerlo.

Per esempio, `{"id":"007","roles":["editor"],"active":true}` produce questo array PHP.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Caricare un file di configurazione o dati di test

Scegli **Scarica .php** per salvare `data.php`. Il file inizia con `<?php` e restituisce l’array. Controllalo, mettilo accanto allo script e caricalo con `$data = require __DIR__ . '/data.php';`. Per una risposta API in tempo reale, decodifica invece il JSON durante l’esecuzione con `json_decode($json, true)`.

## Come PHP gestisce chiavi e numeri

Gli oggetti JSON diventano array associativi e le liste usano indici a partire da zero. Sia `{}` sia `[]` diventano `[]`. PHP converte una chiave come `"8"` nell’intero `8`, ma mantiene `"08"` come stringa. Ricodificando il risultato in JSON, un oggetto con chiavi intere consecutive può diventare una lista.

L’output è destinato a PHP 7 o successivo a 64 bit. Gli identificativi tra virgolette conservano gli zeri iniziali. I valori decimali ed esponenziali usano numeri in virgola mobile e possono essere arrotondati. Simboli del dollaro, virgolette e barre inverse vengono sottoposti a escape nelle stringhe. Esamina l’input con il [formattatore JSON](../json-formatter/) o [converti JSON in istruzioni SQL INSERT](../json-to-sql-insert-converter/) per i dati di test.
