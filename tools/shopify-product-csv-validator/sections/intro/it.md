## Controlla il CSV dei prodotti Shopify prima dell’importazione

Apri il CSV che vuoi importare o incollalo in **CSV dei prodotti**. Scegli **Aggiungi nuovi prodotti** o **Aggiorna prodotti esistenti**. Il controllo indica la riga del foglio di calcolo e la modifica da fare. Seleziona **Prova l’esempio** per vedere una variante duplicata e un prezzo non valido. Il CSV viene elaborato nel browser.

## Correggi le intestazioni e raggruppa le righe delle varianti

Per i nuovi prodotti serve la colonna `Title`. Per aggiungere varianti o aggiornare prodotti serve anche `URL handle`. Il controllo riconosce le intestazioni più comuni dei formati precedenti, come `Handle` e `Variant Price`. Mantieni le intestazioni del file esportato da Shopify, separa le colonne con virgole e salva il file in UTF-8.

Tieni vicine tutte le righe di un prodotto e usa lo stesso handle per ciascuna. Inserisci il titolo nella prima riga e assegna a ogni variante una combinazione diversa di valori delle opzioni. Per esempio, una camicia può avere una riga `Black` e una riga `Blue` con lo stesso handle. Per aggiungere un’altra immagine usa una riga con il solo handle e i dati dell’immagine del prodotto.

## Leggi il report e ripeti il controllo

Nel foglio di calcolo vai al numero di riga indicato, contando l’intestazione come riga 1. Correggi prima gli errori, poi esamina gli avvisi che dipendono dalle impostazioni di importazione. Per esempio, cambia un prezzo da `$19.99` a `19.99`. Salva o incolla il CSV corretto e seleziona di nuovo **Controlla CSV**.

Il controllo riguarda il contenuto del file. Durante l’importazione, Shopify verifica le impostazioni del negozio, i prodotti e le varianti esistenti e la disponibilità delle immagini. Consulta il [formato CSV dei prodotti Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv) per le definizioni delle colonne e un esempio di esportazione.
