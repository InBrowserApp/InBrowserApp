## Come consultare un backup del registro chiamate di Android

Quando crei un backup con **SMS Backup & Restore** di SyncTech, includi il registro chiamate. Copia il file XML del registro su questo dispositivo e aprilo qui. Se hai un archivio ZIP, estrai prima il contenuto. Scegli un file XML in UTF-8 di massimo 32 MiB con non più di 100000 chiamate. Per il file separato dei messaggi usa il [convertitore di backup SMS in CSV](/it/tools/sms-backup-to-csv-converter/).

## Trovare le chiamate perse o il tempo totale al telefono

Le chiamate più recenti compaiono per prime. Cerca il nome di un contatto o un numero di telefono e scegli il tipo di chiamata. Ad esempio, seleziona «Perse» per vedere le chiamate di un numero a cui non hai risposto. Le chiamate rifiutate e quelle bloccate hanno categorie distinte. Nei vecchi backup, il campo di un numero nascosto può essere vuoto o contenere un codice negativo.

Il conteggio e la durata totale comprendono tutti i risultati, inclusi i duplicati. Le durate sono espresse in ore, minuti e secondi. Due chiamate in uscita di 90 e 45 secondi durano in totale `00:02:15`. Il totale si basa sulle durate registrate senza applicare le regole di fatturazione del tuo operatore. Gli orari sono in UTC, quindi la data può differire da quella sul telefono.

## Esportare il registro chiamate in un foglio di calcolo

Scarica l’elenco filtrato in formato CSV con codifica UTF-8. Ogni riga contiene data e ora in UTC, timestamp Unix originale in millisecondi, numero, nome del contatto, tipo di chiamata con relativo codice, durata in secondi e, se presente, codice di presentazione dell’ID chiamante. Sono esclusi gli identificativi della SIM e le cifre digitate dopo la composizione del numero. Per i campi di origine consulta le [definizioni dei campi XML di SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/).

Importa i numeri di telefono come testo per conservare gli zeri iniziali. Un apostrofo protegge le celle che potrebbero essere interpretate come formule, inclusi i numeri che iniziano con il segno più. L’elaborazione avviene in questo browser. Mantieni riservato il file scaricato o [oscura i dati delle colonne sensibili](/it/tools/csv-column-redactor/) prima di condividerlo.
