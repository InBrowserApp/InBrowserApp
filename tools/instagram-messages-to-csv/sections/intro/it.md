## Come esportare i messaggi Instagram in CSV

Nel Centro gestione account apri **Le tue informazioni e autorizzazioni** e richiedi un’esportazione sul dispositivo per il profilo Instagram desiderato. Seleziona i messaggi, controlla l’intervallo di date e scegli **JSON**. Un download HTML non può essere convertito qui.

Apri lo ZIP oppure estrailo e seleziona insieme i file numerati di una conversazione. Cerca un percorso come `messages/inbox/alex_123/message_1.json`. Includi `message_2.json` e le parti successive se presenti. Evita esportazioni sovrapposte perché i messaggi duplicati vengono conservati.

## Cosa contiene ogni riga?

Ogni messaggio diventa una riga. Per esempio, `timestamp_ms` di `1704067200000` diventa `2024-01-01T00:00:00.000Z`. Ordina la colonna UTC per leggere in ordine temporale. Filtra per conversazione o file di origine per separare chat con lo stesso titolo.

Una foto può avere un messaggio vuoto e un percorso nella colonna dei media. Link condivisi e percorsi dei media restano testo. Conserva l’archivio originale per i file stessi. I record senza mittente o timestamp utilizzabile vengono contati a parte. Il convertitore non recupera i messaggi eliminati.

## Controlla l’anteprima prima di condividere

Alcune esportazioni memorizzano byte UTF-8 come caratteri Latin-1. Se vedi `cafÃ©` invece di `café`, attiva la riparazione del testo. Lasciala disattivata per conservare le stringhe originali. Il CSV UTF-8 racchiude i campi tra virgolette e aggiunge un apostrofo prima di possibili formule di foglio di calcolo.

La conversione avviene localmente. Rimuovi i dettagli privati con lo [strumento per oscurare colonne CSV](../csv-column-redactor/) prima di condividere. Per confrontare gli account seguiti usa il [controllo follower Instagram](../instagram-followers-checker/).
