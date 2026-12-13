## Come convertire PDF in Markdown

Apri un PDF con testo selezionabile. Il convertitore legge le pagine sul dispositivo e mostra il codice Markdown. Controlla titoli ed elenchi, poi copia il risultato nei tuoi appunti o scarica un file `.md` in UTF-8. Puoi verificare la formattazione nell’[anteprima Markdown](../markdown-previewer/).

## Conservare i riferimenti di pagina negli appunti

Attiva i numeri di pagina per inserire commenti come `<!-- page: 3 -->` prima di ogni pagina. Consentono di trovare una citazione nel documento originale e restano nascosti nella maggior parte delle visualizzazioni Markdown. Disattiva l’opzione per ottenere appunti continui. Questa scelta modifica l’anteprima, il testo copiato e il file scaricato.

## Quali PDF funzionano meglio?

I risultati migliori si ottengono con rapporti, dispense e articoli a colonna singola con un livello di testo. Il convertitore stima i titoli dalla dimensione dei caratteri, unisce le righe spezzate e riconosce elenchi puntati e numerati semplici. Applica l’escape alla punteggiatura Markdown nel codice affinché parentesi quadre e asterischi letterali restino leggibili.

Le colonne possono mescolarsi, le celle delle tabelle possono unirsi e intestazioni o piè di pagina possono ripetersi. Confrontali con l’originale. Per righe e colonne modificabili, prova [Estrai tabelle da PDF](../extract-pdf-tables/). Immagini, grafici, file incorporati e stili visivi vengono omessi.

## Cosa fare se manca una pagina?

Una scansione può contenere solo un’immagine. Le pagine senza testo principale estraibile vengono segnalate. Usa [OCR PDF](../pdf-ocr/) per aggiungere prima un livello di testo ricercabile, poi apri qui il PDF risultante. Per testo semplice senza sintassi Markdown usa l’[estrattore di testo PDF](../pdf-text-extractor/).
