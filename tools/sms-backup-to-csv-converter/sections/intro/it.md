## Come esportare messaggi Android in un foglio di calcolo

Scegli l’**XML dei messaggi** creato da SMS Backup & Restore di SyncTech. Se il backup è compresso, estrai prima l’XML. Registri chiamate, database del telefono e schermate usano altri formati. Questo strumento legge un file XML locale UTF-8 fino a 64 MiB e 100.000 messaggi.

Controlla l’anteprima e scarica il CSV. Importalo come UTF-8 con la virgola come separatore. Imposta le colonne di numeri di telefono e timestamp come **testo** per conservare zeri iniziali, segni più e numeri lunghi. Puoi anche aprirlo nell’[editor CSV](/it/tools/csv-editor/).

## Cosa contiene ogni riga?

Il convertitore segue le [definizioni dei campi XML di SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Ogni SMS o MMS diventa una riga nell’ordine del file. I messaggi ripetuti sono conservati.

- `date_ms` è il timestamp originale in millisecondi. Per esempio, `1704067200000` diventa `2024-01-01T00:00:00.000Z` in `date_utc`.
- `kind` distingue SMS e MMS. `box` usa il codice della cartella Android: 1 per ricevuti, 2 per inviati e 3 per bozze. `read` usa 1 per letto e 0 per non letto.
- `address` e `contact_name` provengono dal backup. I nomi possono mancare. Per MMS di gruppo usa le colonne separate di mittente e destinatari. I nomi dei contatti potrebbero non corrispondere agli indirizzi per posizione.

## Perché un MMS può non contenere testo?

Il convertitore unisce le parti di testo semplice con interruzioni di riga. Un MMS con sola foto produce comunque una riga con corpo vuoto. I dati multimediali e di presentazione sono esclusi. Per backup grandi, crea un backup più piccolo senza contenuti multimediali o seleziona meno conversazioni.

L’elaborazione rimane nel browser. Un apostrofo protettivo viene aggiunto alle celle che potrebbero essere interpretate come formule del foglio di calcolo. Conserva l’XML originale per il ripristino e proteggi il CSV scaricato come i messaggi originali.
