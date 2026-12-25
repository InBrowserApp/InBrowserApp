## Usare un SVG come sfondo CSS

Incolla un elemento `<svg>`, scegli `background-image` e copia la dichiarazione in una regola CSS. Il convertitore aggiunge lo spazio dei nomi SVG se manca nella radice. L’anteprima mostra l’immagine originale prima che la pagina applichi dimensioni o maschere.

Prova l’esempio su un pulsante. Imposta `background-repeat: no-repeat;`, `background-position: center;` e `background-size: 24px 24px;` per mostrare una sola icona centrata. Mantieni il `viewBox` dell’SVG affinché si ridimensioni come previsto.

## Perché l’URL dati contiene %23?

Un URL dati incorpora l’immagine nel foglio di stile. La parte dopo `data:image/svg+xml,` è UTF-8 con codifica percentuale. Un `#` letterale introduce un frammento di URL, quindi un colore come `#2563eb` diventa `%232563eb`. Anche virgolette e interruzioni di riga vengono codificate. Usa **URL dati** quando serve solo l’URL, senza proprietà CSS o involucro `url()`.

## Cambiare il colore dell’icona con una maschera

Un SVG caricato come sfondo è un’immagine separata e non eredita il colore del testo circostante. Per un’icona a un solo colore, copia `mask-image` su un elemento con larghezza e altezza. Aggiungi `background-color: currentColor;`, `mask-size: contain;` e `mask-repeat: no-repeat;`. Le aree opache mostrano il colore dell’elemento, quelle trasparenti lo nascondono.

Le icone piccole e autonome funzionano meglio. Font esterni e immagini collegate potrebbero non essere disponibili in modalità immagine. La codifica non rimuove gli script e non rende sicuro inserire SVG non attendibile nell’HTML. Usa l’[ottimizzatore SVG](/it/tools/svg-optimizer/) per ridurre le dimensioni del sorgente o il [convertitore da file a URI dati](/it/tools/file-to-data-uri-converter/) per ottenere un URL di file Base64.
