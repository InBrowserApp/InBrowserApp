## Aprire un file HAR in Excel o Google Sheets

Apri il pannello Rete negli strumenti per sviluppatori del browser. Ricarica la pagina o ripeti l’azione da misurare, poi esporta la registrazione come file HAR. Usa l’esportazione senza dati sensibili quando disponibile. Trascina qui il file, controlla l’anteprima e scarica il CSV in UTF-8. Durante l’importazione nel foglio di calcolo scegli la virgola come separatore.

Un HAR (HTTP Archive) memorizza le richieste di rete come JSON annidato. Ogni elemento in `log.entries` diventa una riga CSV nell’ordine originale. Le richieste ripetute e i reindirizzamenti rimangono separati. I limiti sono 20 MiB e 20000 richieste.

## Trovare richieste lente o grandi

Ordina `duration_ms` in ordine decrescente per trovare le richieste più lente. Per confrontare il traffico, somma i valori disponibili di `transfer_bytes` per ogni `host`. Per esempio, se una richiesta ha impiegato 850 ms e `wait_ms` era 700, gran parte del tempo è stata spesa aspettando l’inizio della risposta.

- **Tempi**. Le colonne delle fasi usano millisecondi. Il tempo TLS in `ssl_ms` è incluso in `connect_ms`. Sommandoli viene contato due volte. Le richieste possono sovrapporsi, quindi la somma delle durate può sovrastimare il tempo di caricamento.
- **Dimensione**. `body_bytes` misura il corpo della risposta registrato e `content_bytes` la sua dimensione decodificata. `transfer_bytes` è disponibile se il browser ha registrato `_transferSize`. Le misurazioni mancanti e i valori segnaposto negativi rimangono vuoti. Zero rimane zero.
- **Stato**. Uno stato 0 indica che non è stato registrato alcuno stato di risposta HTTP. Usa l’[Analizzatore di rete HAR](../har-analyzer/) per esaminare una richiesta nel grafico a cascata.

## Cosa esclude il CSV

L’esportazione omette intestazioni, cookie, corpi di richiesta e risposta, credenziali URL, stringhe di query e frammenti. Host e percorso sono compilati solo per URL HTTP e HTTPS validi. I percorsi possono comunque contenere nomi o ID degli account. Controlla il CSV prima di condividerlo. Un apostrofo iniziale protegge il testo che un foglio di calcolo potrebbe interpretare come formula.

Per condividere una registrazione in formato HAR, usa [Pulizia dei file HAR](../har-sanitizer/). Per confrontare due caricamenti di pagina, usa [Confrontare file HAR](../har-compare/).
