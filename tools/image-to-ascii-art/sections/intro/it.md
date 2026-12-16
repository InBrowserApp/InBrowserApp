## Trasforma un’immagine in arte ASCII

Scegli un file PNG, JPEG o WebP statico oppure prova l’esempio. Regola la larghezza in base a dove incollerai il testo. Parti da 80 caratteri per un terminale o prova 120 per un’immagine più dettagliata. Copia il risultato o scarica un file di testo semplice.

Una silhouette ben definita su uno sfondo semplice funziona di solito meglio di una scena affollata. Usa lo [strumento per ritagliare immagini](/it/tools/image-cropper/) per eliminare distrazioni o concentrarti su un volto.

## Come l’immagine diventa testo

Ogni carattere rappresenta la luminosità di una piccola area. Su sfondo chiaro, le aree scure usano caratteri densi come `@` e `#`. Le aree chiare usano punti o spazi. Inverti la mappatura per testo chiaro su sfondo scuro. Le aree trasparenti si fondono con lo sfondo scelto.

La maggior parte dei caratteri a spaziatura fissa è più alta che larga. Il convertitore considera ogni cella alta il doppio della larghezza. Un’immagine quadrata larga 80 caratteri produce quindi 40 righe. L’output è limitato a 320 righe.

## Mantieni l’immagine allineata

Usa un font a spaziatura fissa e conserva spazi e interruzioni di riga. Per un README Markdown, incolla l’arte in un blocco di codice delimitato. Se le righe vanno a capo, riduci la larghezza. Il file TXT contiene solo caratteri, quindi usa i colori e il font dell’editor.

Per creare lettere grandi da una frase, prova il [generatore di arte ASCII](/it/tools/ascii-art-generator/). Per estrarre parole scritte da un’immagine, usa [Immagine in testo (OCR)](/it/tools/image-to-text-converter/).
