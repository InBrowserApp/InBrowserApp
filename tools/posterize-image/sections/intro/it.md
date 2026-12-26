## Come posterizzare una foto

Scegli un’immagine PNG, JPEG o WebP oppure prova l’esempio. Per un manifesto o un modello da dipingere, parti da **4 livelli per canale**. Prova 2 per far risaltare le forme o 8 per conservare i dettagli del viso. Prima di scaricare la foto, confrontala con l’originale a dimensioni reali.

## Quanti colori avrà l’immagine?

Il rosso, il verde e il blu vengono arrotondati separatamente al livello più vicino. Con 4 livelli ogni canale può assumere i valori 0, 85, 170 o 255. Ecco un esempio per un pixel RGB: `(60, 150, 220)` → `(85, 170, 255)`. Per i pixel opachi, 4 livelli per canale danno **fino a 64 colori RGB**, mentre 2 livelli ne danno al massimo 8.

Per un effetto a punti in bianco e nero prova il [dithering](../image-dithering/). Per ottenere tracciati modificabili, [vettorizza l’immagine](../image-vectorizer/).

Il PNG mantiene le dimensioni in pixel e la trasparenza dell’originale. Nei pixel semitrasparenti gli arrotondamenti del browser possono modificare leggermente i valori RGB senza alterare il canale alfa.
