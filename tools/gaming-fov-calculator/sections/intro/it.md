## Convertire il FOV orizzontale e verticale

Il campo visivo (FOV) indica quanto del mondo di gioco appare sullo schermo. L’angolo orizzontale va dal bordo sinistro a quello destro, quello verticale dal bordo superiore a quello inferiore. Seleziona l’angolo indicato dal gioco e inserisci i gradi e il rapporto d’aspetto della finestra. Usa l’altro angolo per mantenere la stessa inquadratura in un gioco che usa l’altro asse.

In 16:9, 90° orizzontali corrispondono a circa 58,72° verticali. A 3440 × 1440 gli stessi 90° danno circa 45,43° verticali. Inserisci larghezza e altezza effettive perché la dicitura 21:9 è solo approssimativa.

## Configurare un monitor piatto per il sim racing

Scegli l’opzione del monitor e inserisci la diagonale visibile in pollici. Nella tua posizione di guida abituale misura la distanza dagli occhi al centro dello schermo. Un monitor 16:9 da 27 pollici a 60 cm copre circa 52,96° in orizzontale e 31,30° in verticale. Avvicinandoti aumenti entrambi gli angoli. Verifica le misure con il [Calcolatore di dimensioni dello schermo e PPI](../screen-size-ppi-calculator/).

I valori valgono per un solo schermo piatto centrato davanti a te. Schermi curvi, monitor laterali inclinati e giochi con un rapporto di riferimento fisso o un cursore senza gradi richiedono impostazioni specifiche. Il FOV cambia l’inquadratura. Per il mouse usa il [Calcolatore eDPI](../edpi-calculator/).

## Come si calcolano gli angoli

Con una proiezione prospettica e pixel quadrati, il rapporto tra le tangenti dei semiangoli coincide con il rapporto d’aspetto. Per l’angolo orizzontale H e quello verticale V vale `tan(H / 2) = tan(V / 2) × width / height`. Dividi metà della larghezza dello schermo per la distanza di visione e raddoppia l’arcotangente del risultato per ottenere H. Per V usa l’altezza al posto della larghezza.
