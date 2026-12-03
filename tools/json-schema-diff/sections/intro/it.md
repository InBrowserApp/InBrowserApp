## Confrontare versioni di JSON Schema prima di modificare un’API

Esamina due versioni di JSON Schema per individuare le proprietà diventate obbligatorie, le modifiche ai tipi e i valori enum aggiunti o rimossi. Incolla ciascuno schema o apri un file JSON locale. Il confronto avviene nel browser.

## Individuare il punto in cui cambia lo schema

Inserisci la versione pubblicata in **Prima** e quella proposta in **Dopo**, quindi seleziona **Confronta gli schemi**. Con **Carica esempio** puoi vedere uno schema di risposta API in cui `name` diventa obbligatorio, `id` passa da `integer` a `string` e `archived` viene aggiunto all’enum `status`.

Il risultato mostra il JSON Pointer di ciascuna parola chiave modificata. Ad esempio, `/properties/id/type` punta alla dichiarazione `type` di `id`. Usa i gruppi per esaminare proprietà obbligatorie, tipi o valori enum, oppure filtra per una parte di un puntatore. Modificare soltanto l’ordine delle proprietà obbligatorie, dei nomi dei tipi o dei valori enum lascia invariato il confronto.

## Valutare gli effetti sull’API

Il confronto segue le proprietà dichiarate, le definizioni con nome in `$defs` e `definitions` e gli schemi degli elementi degli array. Mostra anche le modifiche dirette a `$ref`. Per analizzare il contenuto di un file referenziato separatamente, confronta direttamente le versioni di quel file.

Se una proprietà diventa obbligatoria, controlla i dati che la omettono. Se un valore enum viene rimosso, controlla gli esempi e i client che lo inviano ancora. Il resoconto riguarda le parole chiave visualizzate. Usa un validatore JSON Schema con dati rappresentativi per verificare gli effetti combinati dello schema e delle sue regole di convalida.
