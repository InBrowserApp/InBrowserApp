## Tracciare una circonferenza di foratura

Il diametro della circonferenza di foratura (PCD) è il diametro della circonferenza che passa per i **centri** dei fori. Il diametro esterno di una flangia può essere molto più grande. Inserisci il PCD e il numero di fori equidistanti, poi imposta le coordinate del centro in base all'origine del disegno.

Il primo angolo si misura dall'asse X positivo verso l'asse Y positivo. Usa 0° per il foro a destra o 90° per quello in alto. Cambiare la direzione di numerazione lascia fisso il primo foro. La tabella riporta sempre gli angoli in senso antiorario dall'asse X positivo.

## Ricavare il PCD dai fori adiacenti

Misura la distanza rettilinea tra due centri vicini, non l'arco lungo il bordo. Per fori uguali, misura tra i due bordi esterni lungo la linea dei centri e sottrai un diametro del foro. Il metodo funziona anche con un numero dispari di fori.

Per N fori, il passo angolare è 360° / N. La distanza tra centri adiacenti è PCD × sin(180° / N). Dividi questa distanza per lo stesso seno per ottenere il PCD. Sei fori distanti 50 mm danno un PCD di 100 mm e un passo di 60°.

## Verificare le coordinate prima della lavorazione

Per l'angolo θ e il raggio R = PCD / 2, aggiungi R × cos(θ) al centro X e R × sin(θ) al centro Y. Nell'esempio con centro in (0; 0), i primi due fori a 0° e 60° si trovano in (50; 0) e circa (25; 43,30127) mm.

Copia la tabella o salvala come CSV. Se inserisci il diametro del foro, il DXF contiene solo le circonferenze dei fori nelle unità scelte. Esaminalo nel [visualizzatore DXF](../dxf-viewer/) e verifica scala, distanze dai bordi e giochi rispetto al disegno. Il calcolatore non dimensiona gli elementi di fissaggio e non verifica la capacità di carico. Usa il [calcolatore del cerchio](../circle-calculator/) per circonferenza e area.
