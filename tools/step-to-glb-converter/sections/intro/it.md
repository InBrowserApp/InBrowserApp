## Convertire un modello STEP o STP in GLB

Seleziona **Apri file** o trascina un modello `.step` o `.stp` nel convertitore. La conversione avviene nel browser e il file resta sul tuo dispositivo. Esporta l’assieme con tutte le sue parti in un unico file STEP. Seleziona **Prova un esempio** per convertire la staffa di montaggio. Poi seleziona **Scarica GLB** e apri il risultato nel [Visualizzatore GLB / glTF](../gltf-viewer/).

## Verificare scala e orientamento

Un GLB racchiude una scena 3D in un unico file glTF binario per visualizzatori web e altre applicazioni. Il formato GLB usa i metri, quindi uno spigolo lungo 60 mm nel modello STEP misura 0,06 m nel GLB. Il convertitore mappa l’asse Z del modello STEP sull’asse Y verticale di glTF. Le parti mantengono la loro posizione reciproca.

## Cosa mantiene il GLB

Il convertitore trasforma le superfici CAD supportate in mesh triangolari, mantiene ogni parte come mesh separata e riprende i colori supportati dei corpi e delle facce. Le superfici curve vengono approssimate dalla mesh. Conserva il file STEP per modificare o misurare le superfici CAD originali.

Per esaminare il modello CAD prima della conversione, aprilo nel [Visualizzatore STEP](../step-viewer/). Per uno slicer che accetta il formato STL, usa il [Convertitore da STEP a STL](../step-to-stl-converter/).
