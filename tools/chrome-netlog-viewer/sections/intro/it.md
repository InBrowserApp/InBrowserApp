## Esportare un NetLog di Chrome

Apri `chrome://net-export` in Chrome, scegli **Start Logging to Disk** e riproduci il problema di rete. Interrompi la registrazione per completare il file JSON. Apri qui il file oppure prova l’esempio per vedere un errore DNS, una connessione rifiutata e un errore HTTP. Il visualizzatore legge l’esportazione nel browser.

## Trovare errori DNS, di connessione e di richiesta

Chrome assegna gli eventi correlati alla stessa sorgente. Filtra le **Sorgenti** per **Richieste**, **DNS** o **Connessioni** e cerca un URL, un host o il nome di un errore. Attiva **Solo errori** per trovare le sorgenti con errori di rete di Chrome o risposte HTTP con stato 4xx o 5xx. I nomi degli errori di Chrome provengono dall’esportazione, quando disponibili.

## Seguire gli eventi di una sorgente

Apri una sorgente per leggere i suoi eventi nell’ordine di acquisizione. I tempi sono mostrati in millisecondi dall’inizio del registro. Espandi **Parametri** per esaminare i campi registrati oppure segui una sorgente correlata quando Chrome ha registrato un collegamento. Il visualizzatore accetta esportazioni JSON NetLog complete fino a 100 MiB. La modalità di registrazione predefinita di Chrome è sufficiente per la maggior parte dei controlli DNS e di connessione.
