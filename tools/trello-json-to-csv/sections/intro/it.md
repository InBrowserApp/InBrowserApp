## Come esportare una bacheca Trello in CSV

Apri il menu della bacheca in Trello, scegli **Stampa, esporta e condividi**, quindi esporta JSON. Salva il file e aprilo qui. Controlla l’anteprima e scarica il CSV. Se hai uno ZIP dello spazio di lavoro, estrai prima il JSON di una bacheca.

La [guida all’esportazione di Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) spiega che i membri della bacheca possono esportare JSON. L’esportazione CSV integrata richiede uno spazio di lavoro Premium. Questo convertitore legge il file localmente senza collegarsi al tuo account.

## Cosa contiene ogni riga

Ogni riga rappresenta una scheda nell’ordine del file. Per esempio, una scheda assegnata ad Ana e Sam nella lista Revisione rimane su una sola riga. I nomi dei membri condividono una cella, separati da punti e virgola. Liste e membri sono abbinati tramite ID. Un ID senza corrispondenza rimane visibile. Le etichette senza nome usano il colore, se disponibile.

Il CSV usa intestazioni in inglese. Include descrizioni, ID delle schede, link, date di inizio e scadenza, completamento della scadenza e ultima attività. Le date mantengono il fuso orario originale. Le schede archiviate sono incluse. Filtra separatamente `Card archived` e `List archived` per escludere le schede archiviate e quelle nelle liste archiviate.

## Prima di condividere il foglio

Le schede senza un nome utilizzabile vengono saltate. Commenti, allegati, campi personalizzati ed elementi delle checklist sono esclusi. Il CSV serve per i report e non può ripristinare la bacheca. Al testo interpretabile come formula viene anteposto un apostrofo.

Controlla descrizioni private e nomi dei membri nell’[editor CSV](../csv-editor/) o [rimuovi le colonne sensibili](../csv-column-redactor/) prima di condividere. Per creare una cartella di lavoro Excel, [converti il CSV in XLSX](../csv-to-xlsx-converter/).
