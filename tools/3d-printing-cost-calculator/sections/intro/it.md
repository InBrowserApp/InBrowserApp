## Stimare il costo del filamento per una stampa 3D

Dopo lo slicing, inserisci il consumo totale del lavoro in grammi in **Filamento usato**. Usa il totale dello slicer per l’intera stampa, inclusi i supporti e il materiale di spurgo che lo slicer conteggia. Inserisci il **Prezzo della bobina** che hai pagato e il **Peso netto del filamento per bobina** riportato sull’etichetta. Il costo del filamento è il prezzo della bobina moltiplicato per la frazione di filamento usata.

Indica i **Pezzi in questo lavoro** per dividere il costo totale per il numero di pezzi finiti sul piano di stampa. Se il piano contiene più pezzi, usa le stime di filamento e di tempo per l’intero piano. Usa la stessa valuta per tutti i prezzi. Il selettore di valuta cambia il modo in cui vengono visualizzati gli importi.

## Includere la corrente e il tempo di utilizzo della stampante

Apri **Costi di elettricità e uso della stampante** e inserisci il **Tempo di stampa** indicato dallo slicer. Per stimare il costo dell’elettricità, usa la potenza media assorbita dalla stampante in watt e la tariffa per chilowattora della tua bolletta. Moltiplica la potenza media in watt per il tempo di stampa in ore, quindi dividi per 1.000 per ottenere i chilowattora. La potenza può variare in base al riscaldamento, al materiale e alla temperatura del piano. Un misuratore di consumo da presa può darti un valore medio per una stampa tipica.

Se tieni conto dell’usura e della manutenzione, inserisci in **Costo orario della stampante** quanto incidono questi costi per ora di utilizzo. Per stabilire un prezzo di vendita, calcola separatamente il costo del lavoro, l’imballaggio e il margine di guadagno.

## Calcolare il costo con un esempio

Seleziona **Prova un esempio** per un lavoro che usa 120 g da una bobina da 1.000 g che costa 25. Il filamento costa 3,00. Con una potenza media di 100 W, una stampa di quattro ore consuma 0,4 kWh. A 0,25 per kWh, l’elettricità aggiunge 0,10. Il costo della stampante di 0,50 all’ora aggiunge 2,00. Il totale è 5,10, pari a 2,55 per pezzo se ci sono due pezzi sul piano.

Per esaminare il lavoro dopo lo slicing e controllare i percorsi di stampa, apri il [Visualizzatore G-code](../gcode-viewer/).
