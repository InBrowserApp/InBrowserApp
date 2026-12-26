## Come estrarre numeri da una stringa di testo

Incolla il testo di un foglio di calcolo, di un elenco di prodotti o di un messaggio. **Sequenze di cifre** individua ogni gruppo di cifre consecutive, anche dentro una parola. Per esempio, `A007 B12 A007` restituisce `007`, `12` e `007` su righe separate. Attiva **Rimuovi duplicati** per tenere solo la prima occorrenza di ogni corrispondenza esatta. I codici `007` e `7` restano distinti.

## Mantenere segni e decimali

Scegli **Punto decimale** per `-1,234.50` o **Virgola decimale** per `-1.234,50`. L’altro simbolo può separare le migliaia in gruppi di tre cifre. Gli spazi separano i numeri. Con il punto decimale, `1,234` è un solo numero. Se ne vuoi due, scrivi `1, 234` o passa alle sequenze di cifre.

Il segno subito prima del numero resta se non è preceduto da una lettera o da una cifra. Così `A-12` dà `12` e `3-5` dà `3` e `5`. Date, frazioni e notazione scientifica non vengono interpretate. Per esempio, `2e3` dà `2` e `3`. Per mantenere interi i numeri di telefono usa l’[Estrattore numeri di telefono](../phone-number-extractor/).

## Copiare una colonna o scaricare un file di testo

L’elenco conserva cifre, separatori e ordine originali. Prima di incollare, imposta la colonna di destinazione come testo per mantenere gli zeri iniziali e gli ID lunghi. Per ottenere una sola riga usa il [Convertitore di elenchi separati da virgole](../comma-separated-list-converter/). L’elaborazione avviene nel browser.
