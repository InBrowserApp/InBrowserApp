## Quanto impiega un condensatore a caricarsi?

Inserisci resistenza e capacità, poi seleziona carica o scarica. Imposta il tempo trascorso per controllare la tensione del condensatore in quell’istante. Inserisci una tensione desiderata per trovare il tempo prima che il circuito superi la soglia. Le due letture sono indipendenti.

La costante di tempo RC è `τ = R × C`. Usa ohm e farad per ottenere secondi. Con **10 kΩ e 100 µF**, la costante è **1 s**. Raddoppiare uno dei componenti raddoppia il tempo per raggiungere la stessa frazione della variazione di tensione.

- **Carica** da zero verso un’alimentazione costante: `V(t) = Vs × (1 − exp(−t/τ))`. Con 5 V, il condensatore raggiunge circa 3,161 V dopo 1 s e supera 3,3 V dopo circa 1,079 s.
- **Scarica** attraverso la resistenza: `V(t) = V₀ × exp(−t/τ)`. Partendo da 5 V, restano circa 1,839 V dopo 1 s. In entrambi i sensi, raggiungere metà richiede circa 0,693 s in questo esempio.

## Perché usare cinque costanti di tempo?

Dopo una costante è completato circa il 63,2% della variazione di tensione. Dopo cinque, circa il 99,33%. La curva ideale si avvicina asintoticamente alla tensione finale, quindi scegli un obiettivo strettamente tra zero e la tensione completa.

Per un ritardo RC usa la soglia di commutazione dell’ingresso dalla scheda tecnica. Il modello assume resistenza e capacità costanti senza perdite o carichi aggiuntivi. Tolleranze e carico possono modificare il ritardo. Per taglio e fase dei filtri, consulta il [diagramma di Bode RC e RLC](../rc-rlc-bode-plot/).
