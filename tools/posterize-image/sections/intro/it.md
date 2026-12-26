## Come posterizzare una foto

Scegli un’immagine PNG, JPEG o WebP oppure prova l’esempio. Per un manifesto o un modello da dipingere, parti da **4 livelli per canale**. Prova 2 per far risaltare le forme o 8 per conservare i dettagli del viso. Prima di scaricare la foto, confrontala con l’originale a dimensioni reali.

## Quanti colori avrà l’immagine?

Il rosso, il verde e il blu vengono arrotondati separatamente al livello più vicino. Con 4 livelli ogni canale può assumere i valori 0, 85, 170 o 255. Ecco un esempio per un pixel RGB: `(60, 150, 220)` → `(85, 170, 255)`. Sono possibili **fino a 64 combinazioni RGB**. Il numero effettivo dipende dalla foto.

Anche con 2 livelli puoi ottenere 8 colori. Per un effetto a punti in bianco e nero prova il [dithering](../image-dithering/). Per ottenere tracciati modificabili, [vettorizza l’immagine](../image-vectorizer/).

Il PNG mantiene le dimensioni in pixel e la trasparenza dell’originale. Su uno sfondo diverso i bordi semitrasparenti possono cambiare aspetto.
