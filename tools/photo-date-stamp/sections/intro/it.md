## Come aggiungere una data alle foto

Scegli una o più foto statiche JPEG, PNG o WebP. L’anteprima usa la data di scatto originale di ogni foto quando disponibile. Scegli angolo, dimensione e colore del testo, poi decidi se includere l’ora. Passa tra le foto per verificare che la scritta lasci visibili volti e dettagli importanti.

Scarica la foto selezionata o tutto il gruppo in ZIP. Per esempio, per un viaggio di tre giorni mantieni la data della fotocamera di ogni foto e applica lo stesso stile a tutte. Per scansioni di un unico evento, inserisci una data e applicala al gruppo.

## Da dove proviene la data?

Lo strumento legge il campo EXIF `DateTimeOriginal`. Un valore della fotocamera `2024:06:15 18:30:12` può apparire come **2024-06-15 18:30**. L’ora rimane quella della fotocamera, anche se il browser usa un altro fuso. Se l’orologio della fotocamera era errato, modifica data o ora prima di esportare.

App di messaggistica e schermate spesso omettono la data di scatto. La data di modifica può essere semplicemente il giorno della copia, quindi lo strumento lascia vuote le date mancanti. Usa il [visualizzatore EXIF](/it/tools/exif-viewer/) per esaminare i metadati originali.

## Cosa cambia nella copia scaricata?

La scritta diventa parte dei pixel dell’immagine. L’originale rimane invariato. La copia mantiene dimensioni e orientamento visualizzati. Le foto JPEG vengono ricodificate in JPEG, con possibile lieve perdita di qualità. Gli input PNG e WebP producono copie PNG con trasparenza conservata. I metadati originali non vengono copiati. Per un nome, una nota di copyright o un logo usa lo [strumento filigrana](/it/tools/image-watermark/).
