## Dividere un STL per la stampa 3D

Apri o trascina un file `.stl` ASCII o binario. In **Taglia**, scegli l’asse X, Y o Z. Il piano di taglio è perpendicolare all’asse scelto. Sposta il cursore o inserisci una posizione nelle coordinate originali del modello, quindi seleziona **Taglia modello**. L’anteprima mostra le due parti separate per consentirti di esaminare le nuove facce. Scarica uno dei lati come STL oppure salva entrambi e importali nello slicer.

È utile se il modello è troppo alto per la stampante, se vuoi stampare le parti con orientamenti diversi o se ti serve solo una sezione. Il taglio aggiunge facce dove il piano attraversa il solido. Le parti esportate mantengono le rispettive posizioni originali. Puoi quindi ricomporle in un programma che conserva le coordinate STL all’importazione.

## Ridimensionare un STL con una percentuale

In **Ridimensiona**, inserisci una percentuale e confronta le dimensioni risultanti lungo X, Y e Z con quelle originali. Usa il 50% per dimezzare tutte le dimensioni o il 200% per raddoppiarle. Il ridimensionamento mantiene le proporzioni del modello e usa l’origine del file come riferimento. Il formato STL memorizza le coordinate senza indicare l’unità. Usa quindi la stessa unità di lunghezza del modello originale o dello slicer.

## Usare una mesh chiusa

Il taglio con un piano richiede un solido chiuso con facce orientate in modo coerente, così è possibile chiudere le nuove superfici. Se la mesh presenta aperture o facce con orientamenti inattesi, prova lo strumento [Riparazione mesh STL](/tools/stl-mesh-repair/) e controlla il risultato prima di tagliare di nuovo. Puoi comunque ridimensionare le mesh di superficie. Tutta l’elaborazione avviene nel browser.
