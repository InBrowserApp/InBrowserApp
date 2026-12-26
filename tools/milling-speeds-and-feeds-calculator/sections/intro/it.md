## Come calcolare velocità e avanzamenti di fresatura

Parti dalla velocità di taglio e dall’avanzamento per dente indicati dal produttore dell’utensile per il materiale e la lavorazione. Inserisci il diametro di taglio effettivo e il numero di denti che tagliano a ogni giro. Per una normale fresa a candela a quattro taglienti, inserisci 4. Cambiando unità i valori vengono convertiti, così puoi usare una tabella in pollici su una fresatrice CNC metrica.

### Dalla velocità di taglio ai giri del mandrino

A ogni giro il tagliente percorre una distanza pari a `π × diametro`. Per il diametro in millimetri e la velocità di taglio in m/min usa `giri/min = 1000 × velocità di taglio / (π × diametro)`. Per pollici e piedi al minuto (SFM), sostituisci 1000 con 12.

L’avanzamento per dente, spesso chiamato chip load nelle tabelle degli utensili, è la distanza percorsa dalla fresa tra denti successivi. Moltiplicalo per il numero di denti effettivi per ottenere l’avanzamento per giro, poi per i giri del mandrino per ottenere l’avanzamento della tavola in mm/min o pollici al minuto (IPM).

### Cosa succede se la macchina non raggiunge il valore richiesto?

Una fresa da 10 mm a 120 m/min produce circa 3819,72 giri/min. Arrotondando per difetto a 3819 giri/min, con quattro denti e 0,05 mm per dente si ottiene `3819 × 4 × 0,05 = 763,8 mm/min`.

Se l’avanzamento è limitato a 600 mm/min, il mandrino deve rallentare a `600 / (4 × 0,05) = 3000 giri/min` per mantenere lo stesso avanzamento per dente. La velocità di taglio effettiva scende a circa 94,25 m/min. Se il massimo del mandrino è ancora più basso, prevale tale limite.

Verifica che i giri risultanti superino il minimo del mandrino e che la velocità di taglio inferiore sia adatta all’utensile e al pezzo. Impegno radiale, assottigliamento del truciolo, sporgenza dell’utensile e rigidità della macchina influenzano l’avanzamento per dente appropriato. Il calcolatore non compensa questi fattori.

Per le disposizioni circolari di fori, usa il [calcolatore della circonferenza di foratura](/it/tools/bolt-circle-calculator/) per ottenere le coordinate dei centri. Puoi anche [misurare un disegno CAD](/it/tools/cad-measurement/) prima della preparazione.
