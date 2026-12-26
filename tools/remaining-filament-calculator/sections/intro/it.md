## Quanto filamento resta sulla bobina?

Rimuovi clip e adattatori, poi pesa la bobina con il filamento rimasto. Usa il peso a vuoto (tara) indicato dal produttore o pesa una bobina vuota identica. Il peso netto sull’etichetta indica il filamento presente all’acquisto e non va usato come tara.

Sottrai la tara dal peso misurato. Se il totale è 500 g e la bobina vuota pesa 200 g, restano **300 g di filamento**. Se lo slicer prevede 325 g, mancano 25 g. Includi supporti, brim e spurgo nel consumo del materiale. Lascia un margine per gli errori della bilancia e per il tratto finale che la stampante non riesce a trascinare.

## Come convertire il peso del filamento in lunghezza

Scegli il materiale e controlla il diametro sulla bobina. Le densità predefinite sono approssimative. Per miscele e filamenti caricati scegli l’opzione personalizzata e inserisci la densità della scheda tecnica.

Un metro di filamento tondo di diametro `d` in millimetri occupa `π × (d / 2)²` cm³. Moltiplica il volume per la densità in g/cm³ per ottenere i grammi al metro. Dividi i grammi residui per questo valore per stimare la lunghezza. Con PLA da 1,75 mm e densità di 1,24 g/cm³, 300 g corrispondono a circa **100,59 m**. Diametro e densità influiscono sulla lunghezza stimata, mentre il peso misurato resta invariato.

Controlla i percorsi nel [visualizzatore di G-code](../gcode-viewer/) o stima il prezzo con il [calcolatore dei costi di stampa 3D](../3d-printing-cost-calculator/).
