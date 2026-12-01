## Convertire un GLB in file glTF separati

Apri un modello glTF 2.0 binario con estensione `.glb` oppure prova il modello di esempio con texture. Seleziona **Scarica ZIP glTF** per salvare il file `.gltf` leggibile, il buffer `.bin` se presente e le immagini delle texture estratte. Decomprimi l’archivio prima di aprire il glTF in un editor o visualizzatore. Tieni insieme i file e la cartella delle texture, così il modello può trovare le sue risorse.

Il glTF con file separati è utile per esaminare il JSON della scena, sostituire una texture o modificare e tenere sotto controllo di versione le singole risorse. La conversione conserva la scena, i materiali, le animazioni e i riferimenti alle estensioni originali. La geometria binaria e i dati delle mesh compresse mantengono il formato originale. L’elaborazione avviene nel tuo browser.

## Estrarre singole immagini delle texture

La sezione **Texture estratte** elenca le immagini incorporate nel GLB. Seleziona **Scarica** accanto a un’immagine per salvarla separatamente. Lo strumento conserva i byte e la codifica originali delle immagini, sia nei formati comuni come PNG e JPEG sia nei formati supportati da estensioni, come WebP o KTX2. Puoi scaricare un’immagine KTX2 per aprirla in un editor compatibile anche se il browser non riesce a mostrarne un’anteprima.

Le texture indicate come file esterni sono elencate a parte. Mantienile nelle posizioni relative originali rispetto al glTF esportato. Un modello può anche usare solo i colori dei materiali e non contenere immagini.

## Aprire il glTF esportato con i file associati

Apri il file `.gltf`, il relativo `.bin` e le texture insieme nel [Visualizzatore GLB / glTF](../gltf-viewer/), oppure scegli la cartella estratta se le texture sono in sottocartelle. Per esempio, un GLB con una geometria incorporata e una texture PNG diventa un documento glTF, un buffer binario della geometria e un file di texture. Usa il [Convertitore da glTF a GLB](../gltf-to-glb-converter/) per riunire i file separati in un unico GLB. [Formato di file glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
