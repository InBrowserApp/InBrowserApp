## Esporta i metadati delle foto in un foglio di calcolo

Seleziona più foto originali o trascinale insieme. Controlla la tabella, scegli se includere le coordinate GPS e scarica il CSV UTF-8. Ogni file occupa una riga nell’ordine di selezione, anche quando due file hanno lo stesso nome. In Excel o un altro foglio di calcolo filtra per modello di fotocamera o ordina per data di scatto.

## Leggere le impostazioni nel CSV

La data di scatto proviene dal tag EXIF `DateTimeOriginal`. L’ora `2025:04:12 16:30:00` viene scritta come `2025-04-12 16:30:00` senza conversione del fuso orario. La data di modifica del file non viene mai usata al suo posto.

Il tempo di esposizione è in secondi. Una velocità di 1/250 s diventa `0.004`. Una foto a f/2.8 con un obiettivo da 50 mm ha numero f `2.8` e lunghezza focale `50`. Marca, modello, obiettivo, ISO e dimensione in byte hanno colonne separate.

## Perché alcune celle sono vuote?

Un’immagine leggibile può non avere alcuni o tutti i tag selezionati. Schermate e app di messaggistica spesso omettono i dati EXIF. Un file illeggibile può essere danneggiato o in un formato non supportato. Entrambi restano nel CSV per confrontare l’elenco con gli originali. Usa il [visualizzatore EXIF](../exif-viewer/) per esaminare un file in dettaglio.

Le coordinate sono escluse per impostazione predefinita. Attivale solo se vuoi condividere i luoghi registrati. Il CSV usa gradi decimali e valori negativi per sud e ovest. Controlla anche nomi e orari prima di condividere. Per rimuovere i metadati dalle foto usa lo [strumento per pulire i metadati](../image-metadata-cleaner/).
