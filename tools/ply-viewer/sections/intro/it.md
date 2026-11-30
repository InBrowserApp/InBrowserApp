## Aprire una nuvola di punti o una mesh PLY

Apri o trascina un file `.ply` per esaminarlo in 3D. Il visualizzatore legge PLY testuali in ASCII e PLY binari sia little-endian sia big-endian. Puoi esaminare nuvole di punti ottenute da scansioni e mesh poligonali esportate da programmi 3D. Il file resta sul tuo dispositivo. Prova l’esempio del terreno colorato per esplorare una nuvola di punti.

## Esaminare punti, superfici e colori

Trascina per ruotare e usa la rotellina o il gesto di pizzicamento per regolare lo zoom. In una nuvola di punti, regola **Dimensione dei punti** per vedere meglio i punti più distanti o distinguere quelli vicini fra loro. La dimensione dei punti cambia l’anteprima sullo schermo. Per le mesh puoi passare alla vista wireframe o misurare la distanza tra due punti della superficie.

I file PLY possono memorizzare un colore RGB distinto per ogni punto o vertice della mesh. Il visualizzatore usa quei colori quando sono presenti. La geometria PLY standard memorizza le coordinate e può descrivere facce poligonali che collegano i vertici. Il visualizzatore divide i poligoni in triangoli per mostrarli.

## Leggere conteggi e dimensioni

**Punti** indica il numero di posizioni in una nuvola di punti. Per le mesh, **Vertici** indica quanti vertici sono presenti nel file e **Triangoli** indica quanti triangoli sono visualizzati. Le dimensioni complessive si basano sulle coordinate nel file. Il formato PLY non definisce un’unità di lunghezza standard. Per interpretare i valori, usa l’unità dello scanner originale o delle impostazioni di esportazione.

Se hai una mesh salvata come STL, aprila nel [Visualizzatore STL](../stl-viewer/).
