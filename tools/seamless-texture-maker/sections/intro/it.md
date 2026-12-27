## Come creare una texture senza giunzioni da una foto

Scegli un primo piano di pietra, sabbia, erba o carta con illuminazione uniforme. Passa da **Originale** a **Ripetuta** per confrontare una ripetizione 3 × 3 prima e dopo la sfumatura. Osserva le giunzioni in cui si incontrano quattro angoli. Usa **Tessera singola** per controllare l’immagine da scaricare.

Inizia con una sovrapposizione del 20%. Aumentala se una linea retta è ancora evidente. Riducila se i dettagli appaiono doppi. Lo strumento sfuma i bordi opposti in orizzontale e in verticale, inclusa la trasparenza. Non può allineare file di mattoni, rimuovere un’ombra marcata o nascondere un oggetto caratteristico che si ripete in ogni tessera. [Ritaglia prima l’immagine](../image-cropper/) per escludere questi elementi.

## Perché il PNG è più piccolo della mia immagine?

La sovrapposizione usa due volte una parte della foto. Per una foto di **1000 × 600 px** al 20%, i bordi sinistro e destro condividono una striscia di 200 px e quelli superiore e inferiore una di 120 px. La tessera risultante misura **800 × 480 px**. Ogni sovrapposizione viene arrotondata a pixel interi, con un minimo di tre pixel.

## Usare la texture ripetibile

Il download contiene una sola tessera PNG in ogni modalità di anteprima. Per uno sfondo web, imposta `background-repeat: repeat` nel CSS. Per un materiale 3D, usa la ripetizione su entrambi gli assi. Per una texture di altezza in scala di grigi, il [generatore di mappe normali](../normal-map-generator/) può raccordare i bordi durante il calcolo dei dettagli della superficie.
