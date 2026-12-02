## Convertire un modello STEP o STP in Wavefront OBJ

Seleziona **Apri file** o trascina un modello `.step` o `.stp`. Per convertire un assieme, esportalo prima in un unico file STEP con tutte le sue parti. Seleziona **Prova un esempio** per convertire una staffa di montaggio, poi scarica il file `.obj` e aprilo nel [Visualizzatore OBJ](../obj-viewer/) o nel tuo programma di modellazione 3D. Il convertitore funziona in locale nel browser.

## Mantenere la posizione delle parti, la scala e gli assi

Il formato OBJ memorizza le coordinate senza unità di misura. Il convertitore le esprime in millimetri, quindi uno spigolo di 60 mm ha una lunghezza di 60 nelle coordinate dell’OBJ. Scegli i millimetri quando importi il file oppure applica il fattore di scala appropriato se il progetto usa i metri. La conversione mantiene gli assi del modello STEP e la posizione delle parti. Se il programma chiede di scegliere l’asse verticale all’importazione, usa quello corrispondente all’orientamento del modello di origine.

## Cosa mantiene il file OBJ

Il convertitore suddivide in triangoli le superfici CAD supportate, scrive le parti esportate come oggetti con un nome e include le normali dei vertici quando sono disponibili. I triangoli approssimano le superfici curve. Conserva il file STEP per modificare o misurare la geometria CAD originale. Il file `.obj` contiene la geometria. Per mantenere i colori supportati dei corpi e delle facce in un unico file, usa il [Convertitore da STEP a GLB](../step-to-glb-converter/).
