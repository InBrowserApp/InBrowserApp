## Come esportare i post X in CSV

Richiedi una copia dei tuoi dati nelle impostazioni dell’account X (ex Twitter). Quando il download è pronto, estrai lo ZIP sul dispositivo e apri la cartella `data`. Scegli `tweets.js` o il vecchio `tweet.js`. Se trovi anche file come `tweets-part1.js`, selezionali insieme.

Visualizza fino a dieci post e scarica il CSV completo. Vengono letti solo i file dei post selezionati. Il convertitore non richiede password, messaggi diretti o cartella multimediale. Legge il JSON nell’assegnazione dell’archivio senza eseguire JavaScript.

## Cosa contiene ogni riga?

Ogni post leggibile diventa una riga. Le prime colonne mostrano ora UTC, testo archiviato, Mi piace e repost. Per esempio, due file con 80 e 20 post validi producono **100 righe** più l’intestazione. Le righe seguono l’ordine di selezione dei file e poi l’ordine dell’archivio. I post ripetuti vengono conservati.

Il CSV include anche ID e link del post, lingua, dettagli della risposta, hashtag e link web espansi quando disponibili. I conteggi riflettono la data di esportazione. I link brevi nel testo rimangono come archiviati. File multimediali e file separati dei post lunghi sono esclusi. Le voci senza ID o campo di testo utilizzabile vengono conteggiate come omissioni.

## Come conservare gli ID lunghi in Excel

Importa il file UTF-8 come dati separati da virgole. Imposta le colonne ID di post e risposte come **Testo** prima del caricamento. Aprire direttamente il file può arrotondare numeri lunghi. I campi che potrebbero iniziare una formula possono ricevere un apostrofo protettivo.

Usa l’[editor CSV](../csv-editor/) per filtrare le righe o lo [strumento per oscurare colonne CSV](../csv-column-redactor/) per rimuovere colonne sensibili prima di condividere. Controlla anche i dati personali nel testo.
