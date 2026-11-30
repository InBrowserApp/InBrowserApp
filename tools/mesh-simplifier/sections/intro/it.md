## Ridurre i triangoli di una mesh STL o OBJ

Apri o trascina un file `.stl` ASCII o binario oppure un file `.obj` con facce poligonali. Imposta **Triangoli da mantenere** e seleziona **Semplifica mesh**. Un obiettivo del 20% indica di mantenere circa un quinto dei triangoli. In questo modo puoi condividere più facilmente una scansione densa o aprire un modello con molti poligoni in uno slicer o in un editor.

Il semplificatore contrae gli spigoli entro un limite di scostamento dalla forma e mantiene i bordi delle superfici aperte. L’obiettivo è indicativo. I dettagli sottili, gli angoli vivi e i bordi aperti possono richiedere più triangoli. Confronta i conteggi effettivi dopo l’elaborazione per vedere quanta geometria è stata rimossa.

## Confrontare la forma prima di scaricare

Passa da **Originale** a **Semplificata** per esaminare entrambe le versioni nella stessa vista. Attiva **Wireframe** per vedere dove sono stati ridotti i triangoli. Ruota il modello e controlla le caratteristiche importanti per il tuo lavoro, come i piccoli fori, gli spigoli e il contorno di un pezzo scansionato.

Salva il risultato come STL o OBJ nel sistema di coordinate del file originale. Il file OBJ esportato contiene la geometria dei triangoli. Le assegnazioni dei materiali, le coordinate UV e le texture vengono omesse. Il modello viene elaborato sul tuo dispositivo. Per verificare se la mesh presenta fori o altri problemi topologici, apri lo strumento [Verifica del volume e della topologia della mesh](/tools/mesh-inspector/).
