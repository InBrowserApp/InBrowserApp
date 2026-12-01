## Convertire STL o OBJ in GLB

Scegli un file STL o OBJ, oppure prova un modello di esempio. Per un OBJ con texture, seleziona insieme l’OBJ, la libreria di materiali MTL e le texture PNG, JPEG o WebP. Il convertitore crea un unico file glTF 2.0 binario che incorpora la mesh, i materiali supportati e le immagini. Ruota il modello nell’anteprima per controllare il risultato, poi scegli **Scarica GLB**. La conversione avviene interamente sul tuo dispositivo.

Usa il GLB quando ti serve un unico file per un sito web, una presentazione o un visualizzatore 3D. Un STL contiene solitamente triangoli per la stampa 3D. Un OBJ può includere anche gruppi con nome, coordinate delle texture e riferimenti ai materiali. Questi dati vengono trasferiti quando i file associati sono disponibili.

## Includere materiali e texture dell’OBJ

Mantieni i nomi originali dei file a cui fanno riferimento l’OBJ e l’MTL. Usa **Apri cartella** se le texture si trovano in sottocartelle o se più texture hanno lo stesso nome. Se hai già aperto l’OBJ, usa **Aggiungi materiali e texture** per includere l’MTL e le immagini corrispondenti. Se mancano alcuni file associati, l’OBJ viene comunque convertito con i materiali trovati.

Il convertitore conserva i colori diffusi, l’opacità e le texture del colore di base supportati. Le proprietà complesse degli shader meno recenti possono produrre un aspetto diverso nei visualizzatori glTF. Prova l’OBJ con texture di esempio per vedere come il modello, il file dei materiali e l’immagine vengono raccolti in un unico GLB.

## Impostare le dimensioni e l’orientamento del modello

Il GLB usa i metri e l’asse Y come asse verticale. STL e OBJ non definiscono un’unità di lunghezza standard per le coordinate. In **Unità di origine**, scegli l’unità usata dal programma che ha esportato il modello. Per esempio, un STL largo 50 unità e disegnato in millimetri diventa largo 0,05 metri nel GLB. Per impostazione predefinita, l’STL usa i millimetri e l’asse Z verso l’alto, mentre l’OBJ usa i metri e l’asse Y verso l’alto.

Usa **Asse verticale** se il modello di origine usa un altro asse verso l’alto. Apri il file scaricato nel [Visualizzatore GLB / glTF](../gltf-viewer/) per controllarlo separatamente. Se devi esaminare o riparare una mesh prima di stamparla, usa [Riparazione mesh STL](../stl-mesh-repair/).
