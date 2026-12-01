## Calcolare area e perimetro dalle coordinate

Apri un file GeoJSON, incolla GeoJSON o inserisci una coppia di latitudine e longitudine per riga in gradi decimali. In un elenco scrivi prima la latitudine, per esempio `51.503, -0.127`. In GeoJSON l’ordine è longitudine, latitudine. Seleziona **Calcola** per vedere entrambe le misure. L’elenco di coordinate si chiude automaticamente collegando l’ultimo punto al primo.

## Come si misurano i fori e i poligoni multipli

I lati seguono i percorsi geodetici più brevi sull’ellissoide WGS 84. Le quote vengono ignorate. Usa anelli senza autointersezioni e mantieni gli eventuali fori all’interno dell’anello esterno. L’area di un poligono è la minore delle due superfici delimitate dall’anello esterno, a cui si sottrae l’area dei fori. Il perimetro comprende il contorno esterno e i bordi dei fori. Se ci sono più poligoni, lo strumento somma le misure di ogni poligono. Le zone sovrapposte vengono conteggiate per ciascun poligono che le contiene.

## Controllare il poligono sulla mappa e scegliere le unità

La mappa collega i vertici forniti per mostrare un’anteprima approssimativa, anche per i contorni che attraversano l’antimeridiano a 180° di longitudine. Il calcolo usa le coordinate originali. Scegli metri quadrati, chilometri quadrati, ettari o acri per l’area e metri, chilometri, piedi o miglia per il perimetro. I file e le coordinate restano nel browser.
