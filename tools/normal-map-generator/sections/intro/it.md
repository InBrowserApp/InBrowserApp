## Come convertire una mappa di altezza in una mappa delle normali

Scegli un’immagine statica PNG, JPEG o WebP oppure carica l’esempio delle piastrelle in rilievo. Usa preferibilmente una mappa di altezza in scala di grigi con le parti alte più chiare. Se una scanalatura appare in rilievo nel rendering, inverti il rilievo. Regola l’intensità e controlla il risultato a dimensioni reali prima di scaricare il PNG.

Una mappa delle normali modifica l’illuminazione della superficie senza aggiungere geometria. Le fughe di un muro di mattoni possono sembrare incavate, ma il profilo resta invariato. Nelle foto a colori la luminosità determina l’altezza. Vernice, ombre e riflessi possono creare rilievi indesiderati.

## OpenGL o DirectX?

Scegli **OpenGL (+Y)** se il verso positivo del canale verde punta verso l’alto, come in Godot, oppure **DirectX (−Y)** per il verso opposto. Se la luce sembra invertita in verticale, cambia formato o inverti il verde in fase di importazione. Le due operazioni si annullano a vicenda. Importa il PNG come mappa delle normali o dati non colore affinché il motore interpreti i canali come direzioni.

## Colori e bordi

Un filtro di Sobel misura la pendenza in un’area di 3 × 3 pixel. L’intensità regola le pendenze prima di normalizzare il vettore. Rosso, verde e blu codificano X, Y e Z nello spazio tangente. Le aree piatte sono blu violaceo, con valori RGB `128, 128, 255`. Il browser legge 8 bit per canale e tratta le trasparenze come se fossero su fondo nero. Il PNG è opaco e mantiene le dimensioni originali.

Se la texture si ripete già senza giunture visibili, collega i bordi per campionare il lato opposto. Altrimenti il filtro ripete il pixel di bordo più vicino. Puoi regolare prima [luminosità e contrasto](../image-brightness-contrast/) o esaminare le texture GPU con il [visualizzatore DDS e KTX2](../dds-ktx2-viewer/).
