## Organizza le foto per data di scatto

Seleziona foto JPEG, HEIC, PNG o TIFF da una o più fotocamere. Scegli un formato di data, controlla i nomi proposti e scarica lo ZIP. Estrailo in una nuova cartella e ordina per nome file per vedere le foto nell’ordine di scatto. I file originali rimangono al loro posto.

Per esempio, una foto chiamata `IMG_4081.JPG` scattata il 5 marzo 2024 alle 14:07:09 diventa `2024-03-05_14-07-09.JPG`. Mantenendo il nome originale ottieni `2024-03-05_14-07-09_IMG_4081.JPG`. Se più scatti avrebbero lo stesso nome, lo strumento aggiunge `_002`, `_003` e così via nell’ordine di selezione. I nomi lunghi possono essere abbreviati e i caratteri problematici sostituiti per l’estrazione.

## Perché alcune foto vengono saltate

Lo strumento legge il tag EXIF `DateTimeOriginal` come registrato dalla fotocamera, senza convertire i fusi orari. Controlla che gli orologi delle fotocamere coincidano prima di unire le raccolte. La data di modifica di un file può cambiare quando lo copi o lo modifichi e quindi non viene mai usata come alternativa.

Schermate, immagini modificate e foto delle app di messaggistica spesso non hanno una data e un’ora di scatto complete. Controlla un file nel [visualizzatore EXIF](/it/tools/exif-viewer/) oppure usa lo [strumento per rinominare file in gruppo](/it/tools/batch-file-renamer/) per numerare i file senza data.

Lo ZIP contiene il contenuto originale dei file, inclusi i dati sulla posizione. Se vuoi rimuovere queste informazioni, usa il [pulitore di metadati delle immagini](/it/tools/image-metadata-cleaner/) sulle copie rinominate prima di condividerle.
