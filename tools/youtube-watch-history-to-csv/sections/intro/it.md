## Esportare la cronologia YouTube in Excel

In Google Takeout seleziona YouTube e YouTube Music e includi la cronologia. Scegli JSON se vuoi orari più facili da ordinare. Scarica e decomprimi l’archivio. Nella cartella della cronologia scegli `watch-history.json` o `watch-history.html`. Il nome può essere tradotto. Usa la cronologia delle visualizzazioni, non quella delle ricerche.

Controlla l’anteprima e scarica il CSV. Importalo in Excel come UTF-8 con la virgola come delimitatore. Imposta le colonne dell’ID e dell’ora come testo per conservare i valori originali. Per una cartella di lavoro Excel usa [CSV in XLSX](../csv-to-xlsx-converter/).

## Cosa rappresenta ogni riga?

Ogni voce con un link video YouTube riconosciuto genera una riga nell’ordine del file. Se hai guardato un video tre volte, ottieni tre righe. Raggruppa per `video_id` per contare le visualizzazioni ripetute o per `channel` per vedere i canali più frequenti. Una voce non indica quanto tempo hai guardato il video.

- `watched_at` conserva l’ora esportata. JSON include di solito un orario UTC. HTML può mostrare una data locale e il fuso orario.
- `video` conserva il titolo collegato in HTML o il testo dell’attività registrato in JSON, che può includere una parola come «Guardato». `video_url` conserva il link.
- `channel` e `channel_url` restano vuoti se assenti. Le voci senza link video utilizzabile, inclusi alcuni video rimossi, vengono saltate.

## Prima di condividere il CSV

Il convertitore funziona in locale e non apre mai i link. Aggiunge un apostrofo davanti alle possibili formule del foglio di calcolo (`video_id = '-abcdefghij`). Titoli e link possono comunque rivelare interessi privati. Controlla il file nell’[editor CSV](../csv-editor/) prima di condividerlo.
