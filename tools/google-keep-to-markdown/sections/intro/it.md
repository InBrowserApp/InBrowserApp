## Esportare le note Google Keep con Google Takeout

In Google Takeout deseleziona tutti i prodotti, seleziona Keep e richiedi un’esportazione ZIP. Scarica l’archivio e aprilo qui. Puoi anche selezionare singoli file JSON dalla cartella Keep estratta. Lo ZIP è la scelta migliore se le note contengono immagini o registrazioni vocali.

Cerca per titolo per controllare una nota, quindi copia il Markdown o scarica un file `.md`. Scarica lo ZIP per l’intero gruppo. La ricerca modifica solo l’anteprima. I file vengono elaborati localmente nel browser.

## Contenuto del Markdown

Ogni nota riceve un nome file numerato per mantenere separate le note con lo stesso titolo. Il titolo diventa un’intestazione. Un elemento selezionato diventa `- [x] Preparare` e uno non selezionato diventa `- [ ] Preparare`. L’elenco mantiene l’ordine dell’esportazione JSON. Etichette, date disponibili in UTC e stato fissato o archiviato compaiono nei metadati YAML.

Le note archiviate sono incluse. Le note nel cestino e i record illeggibili vengono ignorati. Il convertitore usa testo semplice e dati degli elenchi. Formattazione avanzata, promemoria, collaboratori e autorizzazioni di condivisione non vengono trasferiti.

## Spostare i file in Obsidian

Estrai lo ZIP scaricato in una cartella del tuo vault. Mantieni la cartella `media` accanto ai file Markdown affinché i collegamenti relativi funzionino. Le immagini e le registrazioni audio supportate devono trovarsi nella stessa cartella dell’archivio della relativa nota. Un singolo file JSON contiene riferimenti agli allegati, ma non il loro contenuto.

Controlla i conteggi prima di eliminare gli originali. Se mancano allegati, cercali nelle altre parti dell’esportazione di Takeout. Dopo aver riorganizzato le cartelle puoi usare il [controllo dei collegamenti locali Markdown](../markdown-local-link-checker/) o l’[anteprima Markdown](../markdown-previewer/) per esaminare una nota.
