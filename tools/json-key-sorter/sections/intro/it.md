## Ordina le chiavi JSON prima di confrontare i file

Incolla il JSON o apri un file UTF-8. Per impostazione predefinita le chiavi sono ordinate in modo crescente. Scegli l’ordine decrescente per invertire il confronto in ogni oggetto. Copia il risultato formattato o scarica un file JSON. L’elaborazione avviene nel browser.

Per esempio, `{"z":2,"a":[{"y":1,"b":0},3]}` diventa `{"a":[{"b":0,"y":1},3],"z":2}` con l’aggiunta del rientro. Anche l’oggetto nell’array viene ordinato. Il numero `3` resta in seconda posizione perché l’ordine dell’array può avere un significato.

Applica lo stesso ordine a entrambe le versioni di un file di configurazione prima di usare [Text Diff](../text-diff/). Sarà più facile individuare i valori modificati. Per cambiare solo la spaziatura, usa [JSON Formatter](../json-formatter/).

## Come vengono confrontati i nomi delle proprietà?

Lo strumento confronta i nomi decodificati per unità di codice UTF-16, distinguendo maiuscole e minuscole. In ordine crescente, `"10"` precede `"2"` e `"Z"` precede `"a"`. L’ordine è uguale in tutte le lingue dell’interfaccia. Le stringhe conservano le sequenze di escape e numeri come `9007199254740993`, `-0` e `1.20e+3` mantengono la scrittura originale.

## Perché l’input è stato rifiutato?

I nomi duplicati possono indurre un lettore JSON a scartare un valore. Nello stesso oggetto, `"a"` e `"\u0061"` indicano la stessa chiave. Risolvi i duplicati prima di ordinare. Ogni oggetto in un array può comunque avere una propria chiave `"a"`.

Usa JSON rigoroso con virgolette doppie. In presenza di commenti, virgole finali o virgolette mancanti, esamina le modifiche suggerite da [JSON Repair](../json-repair/). I limiti sono 1 MiB di input, 50.000 valori inclusi i contenitori, 64 livelli di annidamento e 2 MiB di output formattato. Il rientro può aumentare molto la dimensione dei file profondamente annidati.
