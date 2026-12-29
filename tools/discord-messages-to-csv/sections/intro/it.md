## Quali messaggi di Discord posso esportare?

Il [pacchetto dati di Discord](https://support.discord.com/hc/it/articles/360004957991) contiene i messaggi che **hai inviato tu** in privato, nelle chat di gruppo e nei canali dei server. Richiedili in Impostazioni utente → Dati e privacy. Mancano le risposte degli altri e i messaggi che hai eliminato, quindi non puoi ricostruire la conversazione completa.

## Unire i canali o esportarne uno solo

Apri lo ZIP per unire le cartelle dei canali. Il convertitore legge solo i file JSON dei messaggi. Per un solo canale, estrai il suo file `messages.json` e aprilo separatamente. I vecchi pacchetti con `messages.csv` contengono già file CSV e non vengono elaborati.

Limiti: 512 MiB per ZIP o totali, 32 MiB per file di messaggi e 500.000 messaggi.

Ogni riga conserva data e ora originali, ID del messaggio, testo e link agli allegati. Per un messaggio in `Messages/c123456789012345678/messages.json`, la colonna `channel_id` contiene `123456789012345678`. Se apri il JSON da solo manca il nome della cartella e la colonna resta vuota. I link possono scadere. Il CSV li conserva senza scaricare gli allegati.

## Mantenere intatti gli ID lunghi in Excel

Scegli **Dati → Da testo/CSV** e imposta entrambe le colonne degli ID su **Testo** prima di caricare i dati. Aprendo direttamente il CSV, Excel può arrotondare gli ID con più di 15 cifre. Il file UTF-8 usa virgole come separatori e virgolette per mantenere gli a capo nei messaggi. Un apostrofo iniziale protegge le celle che potrebbero essere interpretate come formule.

Filtra per canale nell’[editor CSV](../csv-editor/). Prima di condividere un estratto, cerca eventuali dati privati nel testo e [rimuovi le colonne sensibili](../csv-column-redactor/), come quella dei link agli allegati.
