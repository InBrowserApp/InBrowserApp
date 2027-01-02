## Come convertire in Markdown i dati esportati da DeepSeek

Apri lo ZIP ottenuto esportando i tuoi dati da DeepSeek. Puoi anche aprire un file JSON alla volta. Negli archivi più recenti scegli una conversazione in `chat_sessions`. Il file `chat_session_index.json` contiene l’elenco delle conversazioni senza i messaggi. Per le esportazioni meno recenti scegli `conversations.json`.

Cerca per titolo e seleziona una conversazione per visualizzare il Markdown come testo semplice. Puoi copiarlo o salvare un singolo file **.md**. Il pulsante ZIP scarica **tutte le conversazioni leggibili**, anche durante una ricerca. I nomi dei file sono numerati per distinguere le note con lo stesso titolo.

## Quali risposte compaiono nella nota?

La nota inizia con il titolo della conversazione. Seguono le tue domande e le risposte di DeepSeek, ciascuna con una propria intestazione. Si conservano gli elenchi e i delimitatori dei blocchi di codice originali. Restano esclusi i blocchi di ragionamento, i risultati delle ricerche sul web, le chiamate agli strumenti e gli allegati.

Se hai chiesto due versioni di un itinerario, la nota include solo il ramo selezionato nei dati esportati. Il convertitore parte da `current_message_id` o `current_node` e risale ai messaggi precedenti seguendo i collegamenti ai nodi padre. In assenza di una selezione, accetta solo un percorso univoco. Salta le sequenze ambigue o interrotte e le conversazioni senza testo leggibile. Conserva l’archivio originale per ritrovare le risposte alternative e i file.

## Limiti e privacy

L’elaborazione avviene nel browser. Ogni file JSON può avere una dimensione massima di 64 MiB, con un limite complessivo di 256 MiB di dati JSON e 10.000 conversazioni. Se lo ZIP contiene un altro archivio, usa il [visualizzatore di archivi](../archive-viewer/) per trovare i file delle conversazioni.

L’anteprima non carica immagini remote né link esterni. Controlla i dati sensibili e i riferimenti esterni prima di condividere una nota o aprirla in un’altra app. Per ottenere una copia da stampare, usa il [convertitore da Markdown a PDF](../markdown-to-pdf-converter/).
