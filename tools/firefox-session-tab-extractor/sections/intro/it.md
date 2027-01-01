## Come trovare il backup della sessione Firefox

Se Firefox si apre senza le tue schede, prova prima **Cronologia → Ripristina la sessione precedente**. Se hai un backup e vuoi conservare le finestre attuali, puoi estrarre gli indirizzi salvati come segnalibri. Lo strumento legge il file scelto senza modificare il profilo Firefox.

Sul computer, digita `about:support` in Firefox e apri la cartella del profilo. In `sessionstore-backups` cerca file come `recovery.jsonlz4`, `recovery.baklz4` e `previous.jsonlz4`. Quando Firefox è chiuso, nella cartella del profilo potresti trovare anche `sessionstore.jsonlz4`. Copia i file in un posto sicuro prima di riavviare Firefox, perché le sessioni più recenti possono sovrascrivere i backup.

## Quali schede vengono recuperate?

Scegli una copia di backup o una sessione Firefox in formato JSON non compresso. L’anteprima mostra fino a 20 schede. A ogni finestra salvata corrisponde una cartella numerata, ad esempio `Firefox 1`. Se hai visitato A, B e C nella stessa scheda e poi sei tornato a B, compare solo B. Due schede aperte su B generano due segnalibri.

L’esportazione mantiene i link HTTP e HTTPS nell’ordine delle schede. Ignora le pagine interne, i file locali e gli URL con credenziali di accesso incorporate. Restano fuori le schede e le finestre chiuse, le finestre anonime e il resto della cronologia di ogni scheda. Il file HTML non può ripristinare gli accessi ai siti, i moduli o i gruppi di schede.

## Come aprire le pagine recuperate

Scarica `bookmarks.html`. In Firefox scegli **Gestisci segnalibri → Importa e salva → Importa segnalibri da HTML…**. L’importazione aggiunge segnalibri. Se importi due volte, crei duplicati. Mantieni riservati il backup e il file HTML perché i titoli delle pagine e gli URL possono contenere dati personali.

Un file di `bookmarkbackups` contiene i segnalibri salvati anziché le schede aperte. Per quel file usa il [convertitore di segnalibri Firefox in HTML](/it/tools/firefox-bookmarks-to-html-converter/). Per portare i link recuperati in un foglio di calcolo, converti il file HTML scaricato con il [convertitore di segnalibri in CSV](/it/tools/bookmarks-to-csv-converter/).
