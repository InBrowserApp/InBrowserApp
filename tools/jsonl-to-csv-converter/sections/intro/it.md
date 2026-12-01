## Convertire JSON Lines in CSV

Incolla i dati in formato JSON Lines (JSONL o NDJSON) o apri un file UTF-8 dal tuo dispositivo. Inserisci un oggetto JSON per riga. Scegli un separatore, seleziona **Converti in CSV** e copia o scarica il risultato per usarlo in Excel, Fogli Google o un altro strumento per dati. La conversione avviene nel browser.

## Come si formano le righe del CSV

Ogni oggetto diventa una riga. Le chiavi presenti nei record diventano intestazioni di colonna nell’ordine in cui compaiono per la prima volta. Anche i campi introdotti nelle righe successive hanno una propria colonna. I campi mancanti e i valori JSON `null` producono celle vuote. Le righe vuote vengono ignorate. Gli oggetti e gli array annidati restano in formato JSON all’interno di una singola cella, da cui puoi recuperarli come dati strutturati.

Se il primo record contiene `id` e `status` e il secondo `id` e `tags`, il risultato ha tre colonne, nell’ordine `id`, `status` e `tags`. Nella prima riga la cella `tags` è vuota. Nella seconda è vuota la cella `status`, mentre la cella `tags` può contenere l’intero array `["beta","mobile"]`.

## Aprire il CSV in un foglio di calcolo

Usa la virgola per un CSV standard, il punto e virgola se previsto dalle impostazioni di importazione o la tabulazione per ottenere valori separati da tabulazioni. Lascia attiva l’opzione **Tratta le formule come testo** se apri dati provenienti da una fonte di cui non ti fidi. Aggiunge un apostrofo all’inizio delle celle di testo e delle intestazioni che il foglio di calcolo potrebbe interpretare come formule. Disattivala se il sistema di destinazione richiede il testo originale.
