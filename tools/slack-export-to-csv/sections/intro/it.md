## Unire i canali Slack in un foglio di calcolo

Apri uno ZIP di esportazione di uno spazio di lavoro Slack per unire file JSON giornalieri come `general/2024-01-01.json`. La cartella identifica la conversazione. Una cartella di messaggi diretti può mostrare un ID. Sono disponibili solo le conversazioni incluse nell’esportazione.

Puoi anche selezionare insieme i file JSON giornalieri. Includi `users.json` o `org_users.json` dello stesso spazio di lavoro per cercare i nomi dei mittenti. Senza la cartella, la colonna del canale usa l’ID del canale del messaggio se presente, altrimenti resta vuota. Senza un profilo corrispondente, controlla l’ID del mittente.

## Trovare le risposte in un thread

Ogni riga rappresenta un messaggio. Filtra per canale e confronta il `thread_ts` di una risposta con il `ts` del messaggio principale. Per esempio, una risposta con `thread_ts` pari a `1704067200.000100` appartiene al messaggio con quel timestamp nello stesso canale. Importa entrambe le colonne come testo in Excel per conservare tutte le cifre. La colonna dell’ora leggibile usa UTC.

Il CSV conserva il testo esportato, inclusi i codici di menzione Slack, e i nomi dei file presenti. Sono inclusi messaggi dei bot e file condivisi. Eventi amministrativi, record di modifica ed eliminazione, sottotipi non supportati e voci malformate vengono contati come omessi. Layout avanzati e reazioni non vengono ricostruiti. Le righe seguono l’ordine dei file. File sovrapposti possono ripetere messaggi.

## Prima di condividere il CSV

La conversione avviene localmente. Link e allegati non vengono aperti. Il CSV UTF-8 aggiunge un apostrofo prima di possibili formule di foglio di calcolo. Controlla il testo per i dati privati e usa lo [strumento per oscurare colonne CSV](../csv-column-redactor/) per rimuovere gli identificativi. Per altre strutture JSON prova il [convertitore da JSON a CSV](../json-to-csv-converter/).
