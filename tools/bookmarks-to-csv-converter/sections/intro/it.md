## Come esportare i segnalibri del browser in un foglio di calcolo

In Chrome apri Gestione segnalibri e scegli **Esporta segnalibri** dal menu. In Edge apri Preferiti e scegli **Esporta preferiti**. In Firefox apri la libreria dei segnalibri e usa **Importa e salva** per esportarli in HTML. Scegli HTML, non un backup JSON di Firefox.

Rilascia qui il file HTML UTF-8, controlla l’anteprima e scarica il CSV. Aprilo in Excel, Numbers o Google Fogli per ordinare per cartella o trovare URL ripetuti. Il convertitore legge il file localmente senza visitare le pagine salvate né caricare le icone. Il CSV può contenere link privati: controllalo prima di condividerlo.

## Cosa contiene il CSV

Ogni segnalibro web occupa una riga nell’ordine originale. Le intestazioni sono `URL`, `Title`, `Folder` e `AddedUTC`. Per esempio, un segnalibro nella cartella Standard dentro Lavoro ha il percorso `Lavoro/Standard`. I link al livello principale hanno la cartella vuota. Gli indirizzi ripetuti restano nel file anche se i titoli coincidono.

Nei nomi delle cartelle, `/` diventa `~1` e `~` diventa `~0`. Il generatore di segnalibri ripristina questi caratteri grazie alla colonna aggiuntiva `FolderEncoding`.

Il convertitore legge `ADD_DATE` come secondi Unix e scrive data e ora UTC quando disponibili. Le date mancanti rimangono vuote. Titoli e percorsi che potrebbero avviare formule ricevono un apostrofo iniziale.

## Quali voci vengono ignorate?

Il convertitore accetta link HTTP e HTTPS senza credenziali incorporate. Ignora bookmarklet, file locali e pagine delle impostazioni del browser. Cartelle vuote e separatori non creano righe. Il limite è 20 MiB. Anche esportazioni grandi con percorsi lunghi ripetuti possono superare il limite di output.

Per ricreare un file di importazione dopo aver modificato il foglio, usa il [generatore HTML di segnalibri](/it/tools/bookmarks-html-generator/). Per raccogliere link da una normale pagina web, usa l’[estrattore di link HTML](/it/tools/html-link-extractor/).
