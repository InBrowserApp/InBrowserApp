## Esportare Google Tasks in Excel o Fogli Google

In [Google Takeout](https://takeout.google.com/) deseleziona tutti i prodotti, seleziona Google Tasks e crea un’esportazione. Scarica e decomprimi l’archivio, poi apri qui il file `Tasks.json` della cartella Tasks. Controlla l’anteprima e scarica il CSV. La conversione avviene nel browser senza accedere al tuo account Google.

## Come vengono organizzati gli elenchi e le attività secondarie

Ogni attività occupa una riga, nell’ordine del file. Ad esempio, se «Prenotare una sala» è un’attività secondaria di «Organizzare un laboratorio», entrambe compaiono nel foglio di calcolo. Nella riga dell’attività secondaria, la colonna `Parent task` riporta «Organizzare un laboratorio». Il convertitore cerca l’ID dell’attività principale nello stesso elenco. Se l’attività principale manca o il suo ID è ambiguo, il titolo rimane vuoto e l’ID viene comunque esportato.

Il CSV usa intestazioni in inglese e conserva i codici di stato come `needsAction` e `completed`. Include le attività completate e mantiene quelle eliminate o nascoste se presenti. Per escludere queste ultime, filtra le colonne `Deleted` e `Hidden`. Il convertitore ignora le voci senza titolo, senza note e senza ID.

## Scadenze e orari di inizio programmati

La scadenza e l’inizio previsto possono essere diversi. Il CSV mantiene separate le colonne `Due` e `Scheduled start`. Se un orario di inizio è contrassegnato come corrente, viene usato quello, altrimenti viene scelto il primo disponibile. Le date mantengono i fusi orari originali. Il file rispecchia i dati al momento dell’esportazione e non ricrea i promemoria ricorrenti.

Importa il CSV in UTF-8 e imposta il formato delle colonne degli ID e delle date su testo per evitare modifiche automatiche. Un apostrofo precede i valori che potrebbero essere interpretati come formule. Controlla le note private nell’[editor CSV](/it/tools/csv-editor/) prima di condividere il file oppure [converti il CSV in XLSX](/it/tools/csv-to-xlsx-converter/) per ottenere una cartella di lavoro di Excel.
