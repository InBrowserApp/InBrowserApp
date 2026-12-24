## Dividi un file JSON in file più piccoli

Scegli **Numero di record** per importazioni in blocco o **Dimensione file** per i limiti di caricamento. Seleziona il file, imposta il limite e scarica lo ZIP. Estrailo e importa le parti numerate in ordine. L’elaborazione rimane nel browser. Ogni parte è valida autonomamente.

Un file JSON deve contenere un array al livello principale. Con due record per file, `[1, 2, 3]` diventa `[1,2]` e `[3]`. Per 2.500 record e un limite di 1.000, i tre file contengono **1.000**, **1.000** e **500** record. Array e oggetti annidati rimangono con il record padre. Gli ID grandi come `9007199254740993` conservano tutte le cifre.

## Array JSON e JSON Lines

Usa l’estensione `.json` per un array. Per `.jsonl` o `.ndjson`, inserisci un valore JSON completo per riga. Le righe vuote vengono ignorate. Ogni file prodotto mantiene il formato di ingresso. Per cambiare prima formato, usa il [convertitore JSON e JSONL](/it/tools/json-jsonl-converter/).

## Come funziona il limite di dimensione

Un KB equivale a 1.000 byte e un MB a 1.000.000 byte. Il limite include parentesi quadre e virgole dell’array oppure l’interruzione di riga dopo ogni record JSON Lines. Si applica a ogni file estratto. Un carattere può occupare più byte UTF-8. Se un singolo record non entra, aumenta il limite.

Usa un file UTF-8 fino a **100 MiB**. Uno ZIP può contenere fino a **2.000 file**. Se servono più parti, aumenta il numero di record o la dimensione per file. Per riunire gli array usa [Unire file JSON](/it/tools/merge-json-files/) entro i suoi limiti di file e dimensione.
