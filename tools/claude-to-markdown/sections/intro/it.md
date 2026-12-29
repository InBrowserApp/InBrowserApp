## Come convertire un’esportazione Claude in Markdown

In Claude sul web o desktop, apri **Impostazioni → Privacy** e richiedi un’esportazione dei dati. Scarica lo ZIP dall’email quando è pronto. Aprilo qui oppure estrailo e seleziona solo `conversations.json`. I registri delle sessioni Claude Code e i link alle chat condivise usano un formato diverso.

Se ricevi solo `manifest.json`, scarica gli archivi ZIP dai link che trovi nel file. Apri un archivio alla volta ed estrai le note in cartelle separate per evitare di sovrascrivere i file con lo stesso nome.

Cerca per titolo, seleziona una conversazione e copia il Markdown o salva un file **.md**. Lo ZIP scaricato include tutte le chat leggibili, anche con una ricerca attiva. I nomi numerati distinguono le chat con lo stesso titolo. Per usare le note in Obsidian, estrai lo ZIP in una cartella del vault.

## Cosa contiene ogni nota?

Una conversazione chiamata «Piano del giardino» inizia con `# Piano del giardino`. I tuoi messaggi e le risposte di Claude compaiono sotto titoli separati, nell’ordine dell’esportazione. Elenchi, interruzioni di riga e blocchi di codice nel testo vengono conservati. Più versioni di una risposta possono apparire insieme; il convertitore non ricostruisce un ramo selezionato.

I blocchi di testo hanno priorità sul vecchio campo di testo semplice per evitare duplicati. Le conversazioni senza messaggi leggibili vengono saltate. Conserva l’esportazione originale se servono allegati, immagini, attività degli strumenti o altri dati esterni alla trascrizione.

## Privacy e limiti dei file

L’elaborazione rimane nel browser. L’anteprima mostra Markdown come testo semplice e non carica immagini collegate. Un’altra app può seguire link esterni o mostrare HTML incorporato. Controlla dati privati e link prima di importare o condividere una nota.

Il limite è di **64 MiB per il JSON decompresso** e **10.000 conversazioni**. Usa il [visualizzatore di archivi](../archive-viewer/) per trovare il JSON se necessario. Per un’esportazione OpenAI usa [Da ChatGPT a Markdown](../chatgpt-to-markdown/). Per stampare una nota prova [Da Markdown a PDF](../markdown-to-pdf-converter/).
