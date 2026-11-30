## Trasforma un manoscritto Markdown o HTML in un ebook

Incolla una bozza in Markdown o HTML oppure apri un file `.md`, `.markdown`, `.html` o `.htm` con codifica UTF-8. Se vuoi, indica titolo, autore e lingua del libro. Seleziona **Converti in EPUB**, quindi scarica il libro. Il manoscritto rimane sul tuo dispositivo durante l’intera conversione.

## Organizza i capitoli con i titoli e aggiungi i metadati

Il convertitore prende in esame le intestazioni della struttura principale del manoscritto. Ogni intestazione del livello più alto utilizzato apre un capitolo. Per esempio, due intestazioni Markdown precedute da `#` creano due capitoli, mentre quelle di livello inferiore precedute da `##` rimangono al loro interno. Il testo che precede il primo titolo di capitolo viene conservato. L’EPUB include un indice per andare direttamente al capitolo desiderato.

Se lasci vuoto il campo del titolo, il convertitore usa il titolo HTML o la prima intestazione. Per indicare la lingua del libro, inserisci un codice come `en` o `zh-CN`. Un documento HTML può anche specificare la propria lingua tramite l’attributo `lang`.

## Che cosa viene mantenuto nell’EPUB?

L’EPUB usa un’impaginazione adattabile alle dimensioni dello schermo e dei caratteri. Mantiene la formattazione di testo più comune, gli elenchi, le tabelle, i blocchi di codice, i collegamenti alle intestazioni esistenti e le immagini incorporate supportate. Sono esclusi i riferimenti a immagini su disco o sul Web, gli stili personalizzati, gli script e i contenuti multimediali. Se un’immagine viene omessa, rimane il suo testo alternativo, se disponibile.

Apri il libro nel [Lettore EPUB](/it/tools/epub-reader/) per controllare l’ordine dei capitoli e l’impaginazione. Usa il [Validatore EPUB](/it/tools/epub-validator/) per verificare la struttura del libro prima di condividerlo.
