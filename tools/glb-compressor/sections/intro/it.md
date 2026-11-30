## Comprimere un modello GLB nel browser

Apri o trascina un file `.glb` con tutte le risorse incorporate, scegli quali elementi comprimere e seleziona **Comprimi GLB**. Confronta le dimensioni del file originale e di quello compresso e scarica la versione più piccola. Se le impostazioni non riducono le dimensioni del file, conserva l’originale. Il modello resta sul tuo dispositivo.

**Comprimi geometria** applica Meshopt ai dati di vertici e indici compatibili. Cambia il modo in cui vengono memorizzati, conservando i valori originali, il numero di triangoli, i materiali e i dati di animazione. Se la geometria è già compressa, potresti ottenere una riduzione minima.

## Ridurre le dimensioni delle texture incorporate

**Converti texture di colore in WebP** può ridurre le dimensioni delle mappe di colore PNG e JPEG incorporate. Abbassa la **Qualità delle texture** per ottenere un file più piccolo oppure imposta la **Dimensione massima delle texture** per ridurre il lato più lungo mantenendo le proporzioni. Le texture grandi spesso rappresentano una parte importante delle dimensioni di un modello dettagliato.

La conversione in WebP può modificare i dettagli dell’immagine. Le mappe delle normali, le altre texture di dati e le texture di colore con maschera alfa mantengono il formato esistente. Confronta il risultato con la distanza e l’illuminazione che intendi usare.

## Verificare la compatibilità del visualizzatore

Il risultato mostra quali estensioni di compressione sono state aggiunte. Per aprire un glTF 2.0, il visualizzatore deve supportare le estensioni usate dal file, come `EXT_meshopt_compression` o `EXT_texture_webp`. Apri il file scaricato nel [Visualizzatore GLB / glTF](/tools/gltf-viewer/) per controllare il modello e i materiali prima di condividerlo.
