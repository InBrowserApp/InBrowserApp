## Combina file JSON in ordine

Scegli almeno due file JSON UTF-8. Ogni file deve contenere un valore JSON completo. Sposta i file per stabilire l’ordine oppure ordinali per nome per mettere `part2.json` prima di `part10.json`. Controlla l’anteprima, poi copia il risultato o scarica `merged.json`. L’elaborazione rimane nel browser.

## Unisci array e oggetti annidati

Per pagine separate di una risposta API, unendo `[1, 2]` e `[2, 3]` si ottiene `[1, 2, 2, 3]`. Ordine e duplicati sono conservati. Gli array negli oggetti seguono la stessa regola.

Nei file di configurazione, gli oggetti si uniscono chiave per chiave. Combinando `{"ui":{"theme":"light","size":12}}` con `{"ui":{"theme":"dark"}}` si mantiene `size` a 12 e si cambia `theme` in `"dark"`. Se i valori corrispondenti non sono due array o due oggetti, prevale quello successivo. Ciò include `null`, che sostituisce il valore precedente senza eliminare la chiave. Controlla il numero di sostituzioni prima di scaricare.

## Mantieni separati i documenti

Scegli **un elemento di array per file** per conservare intatto ogni valore radice, incluse stringhe, numeri e tipi misti. Per esempio, `[1, 2]` e `[3]` diventano `[[1, 2], [3]]`. Gli ID numerici grandi conservano le cifre.

Per un file con un valore JSON per riga, usa prima il [convertitore JSON e JSONL](/it/tools/json-jsonl-converter/). Per esaminare le modifiche tra due versioni, usa lo [strumento di confronto JSON](/it/tools/json-diff-path/).
