## Converti tra px, rem ed em

Modifica uno qualsiasi dei tre campi per aggiornare gli altri due. Imposta le dimensioni dei font di riferimento in base al foglio di stile su cui stai lavorando. L’ultimo valore modificato rimane fisso quando cambi una dimensione di riferimento. Usa il pulsante di copia accanto a un risultato per ottenere una lunghezza CSS come `1.5rem`.

## Usa la dimensione del font alla radice per rem

Nella maggior parte delle dichiarazioni CSS, `rem` è relativo alla dimensione del font dell’elemento radice, di solito `html`. Se la dimensione alla radice è `16px`, `1rem` equivale a `16px` e `24px` equivalgono a `1.5rem`. Nel campo della radice, inserisci la dimensione calcolata del font usata dalla pagina.

## Scegli la dimensione del font adatta a em

Quando imposti `font-size` in `em`, usa come riferimento la dimensione del font ereditata. Per proprietà come `padding` o `margin`, usa la dimensione del font calcolata per l’elemento stesso. Con un riferimento di `20px`, `1.2em` equivale a `24px`. Le dimensioni di riferimento di em e rem possono differire nello stesso layout.

## Verifica la formula di conversione

Per convertire da pixel, dividi per la dimensione di riferimento corrispondente. Per tornare ai pixel, moltiplica per quella dimensione. Ad esempio, una lunghezza di `24px` diventa `1.5rem` con una dimensione alla radice di `16px` e `1.2em` con un riferimento di `20px`. Qui `px` indica un pixel CSS. Sono ammesse lunghezze frazionarie e con segno quando la proprietà CSS le accetta.
