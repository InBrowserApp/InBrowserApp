## Perché la mia data Excel è diventata un numero?

Excel memorizza le date come conteggi di giorni. Un’esportazione CSV o una cella formattata come numero può mostrare questo valore. Incolla qui una colonna per convertire ogni numero in una data e ogni data in un numero seriale. Copia i risultati nel foglio. Le righe vuote mantengono l’allineamento e i dati restano nel browser.

Nel sistema **1900**, `40729` corrisponde a `2011-07-05`. La parte decimale indica l’ora: `40729,5` corrisponde a `2011-07-05 12:00:00`. Viceversa, `2011-07-05 06:00` dà `40729,25`. Le ore sono arrotondate al secondo più vicino, senza modifiche al fuso orario.

## Quale sistema data devo scegliere?

La maggior parte delle cartelle usa **1900**, dove `1` è `1900-01-01`. Alcune vecchie cartelle Mac usano **1904**, dove `0` è `1904-01-01`. Per la stessa data, i numeri seriali differiscono di **1.462 giorni**. Ad esempio, `2011-07-05` è `39267` nel sistema 1904. Se le date differiscono di circa quattro anni, controlla l’impostazione della cartella prima di modificare i dati.

Per compatibilità con i primi fogli di calcolo, Excel conta un giorno bisestile fittizio nel 1900. Il numero `59` è il 28 febbraio e `61` è il 1° marzo. Questo convertitore segnala il giorno `60` anziché restituire una data errata.

## Come incollare di nuovo le date in Excel

Usa l’ordine anno-mese-giorno per evitare ambiguità. Inserisci i numeri senza separatori delle migliaia; sono accettati punto e virgola come separatori decimali. Formatta le celle di destinazione come **Data** o **Ora** per visualizzare i numeri seriali come date o ore. Per mantenere le date convertite esattamente come mostrate, formatta le celle come **Testo** prima di incollare.

Per i secondi dal 1970, usa il [convertitore di timestamp Unix](/tools/unix-timestamp-converter/). Per controllare la formattazione originale delle celle, apri la cartella nel [visualizzatore Excel](/tools/xlsx-viewer/).
