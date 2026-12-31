## Come esportare le iscrizioni YouTube in un lettore RSS

In Google Takeout seleziona YouTube e YouTube Music. Nell’elenco dei dati inclusi scegli le iscrizioni. Crea l’esportazione, scarica l’archivio e decomprimilo. Apri qui il file `subscriptions.csv` della cartella principale. I nomi dei file e delle cartelle possono variare in base alla lingua del tuo account.

Usa il CSV originale con le colonne ID, URL e titolo del canale, in quest’ordine. Lo strumento legge il file estratto direttamente nel browser. Non accede al tuo account, non carica l’elenco su un server e non richiede le pagine dei canali.

## Seleziona i canali e scarica il file OPML

All’inizio sono selezionati tutti i canali validi. Cerca per nome o ID del canale e deseleziona i canali da escludere. Per esportarne solo alcuni, cancella la ricerca, deseleziona tutti i risultati e seleziona i canali che ti interessano. La selezione rimane invariata quando modifichi la ricerca.

Scarica il file OPML e usa la funzione di importazione del tuo lettore RSS. I feed sono raggruppati in una cartella chiamata YouTube. Usa l’[editor OPML](../opml-editor/) per rinominarli o riorganizzarli. Se il lettore accetta gli URL dei singoli feed, copia gli indirizzi selezionati, uno per riga.

## Come vengono gestiti i duplicati e i canali mancanti?

Ogni ID canale univoco genera un URL del feed nel formato `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Il convertitore conserva la prima occorrenza di ogni ID, usa l’ID se il titolo è vuoto e ignora le righe senza un ID valido. Non verifica se il canale è ancora disponibile.

Un file OPML elenca le iscrizioni. Non contiene video e non modifica il tuo account YouTube. Per lavorare sui video che hai già guardato, usa il [convertitore della cronologia delle visualizzazioni di YouTube in CSV](../youtube-watch-history-to-csv/).
