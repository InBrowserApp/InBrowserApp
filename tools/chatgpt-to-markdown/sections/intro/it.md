## Come convertire la cronologia ChatGPT in Markdown

Richiedi un’esportazione dei dati in ChatGPT da **Impostazioni → Controlli dati → Esporta dati**. Scarica l’archivio dall’email quando è pronto. Apri qui lo ZIP oppure estrailo e seleziona `conversations.json`. Se l’esportazione è divisa in file come `conversations-000.json` e `conversations-001.json`, seleziona insieme i file JSON.

Cerca una conversazione per titolo. Copia il Markdown o salva un singolo file **.md**. Lo ZIP scaricato include **tutte le conversazioni leggibili** dei file aperti, anche quando è attiva una ricerca. Ogni nota ha un numero nel nome del file per distinguere le chat con lo stesso titolo.

## Contenuto delle note

Ogni nota inizia con il titolo della conversazione, seguito da intestazioni per i tuoi messaggi e le risposte di ChatGPT. Gli elenchi, i link e i blocchi di codice delimitati Markdown nel testo sono conservati. L’anteprima mostra testo semplice per evitare il caricamento di link e immagini incorporate. Controlla i contenuti sensibili e i link esterni prima di aprire una nota in un’altra app o condividerla.

Modificare una domanda o rigenerare una risposta può creare più rami. Per esempio, se hai richiesto due versioni di un itinerario, la nota segue il ramo selezionato al momento dell’esportazione. Non combina le due versioni. Se il messaggio attivo manca, il convertitore accetta un unico percorso non ambiguo. Le catene interrotte, le chat ambigue e le conversazioni senza testo visibile vengono conteggiate come saltate.

## Limiti dell’esportazione

Il convertitore legge il testo di utente e assistente. Esclude messaggi nascosti, chiamate agli strumenti, allegati e dati delle immagini. Alcuni indicatori di citazione di ChatGPT possono rimanere come testo. Conserva l’archivio originale se ti servono i file o le risposte alternative.

Ogni file JSON può avere fino a 64 MiB, con 256 MiB di JSON delle conversazioni e 10.000 conversazioni per gruppo. Se uno ZIP contiene un altro ZIP, usa prima il [visualizzatore di archivi](../archive-viewer/) per trovare i file delle conversazioni. Per stampare una nota salvata, aprila nel [convertitore da Markdown a PDF](../markdown-to-pdf-converter/).
