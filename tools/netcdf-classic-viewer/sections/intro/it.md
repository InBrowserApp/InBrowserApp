## Aprire un file NetCDF Classic

Scegli **Apri file NetCDF** o trascina un file `.nc` nel visualizzatore. CDF-1 e CDF-2 sono formati comuni per dati scientifici su griglia, come quelli meteorologici e oceanografici. Usa **Prova un esempio** per esplorare un piccolo insieme di osservazioni oceaniche. Il visualizzatore legge l’intestazione del file e brevi anteprime dei valori localmente nel browser.

## Esaminare variabili, dimensioni e attributi

In **Variabili**, scegli una variabile per vedere il tipo di dati, l’ordine delle dimensioni, la forma e gli attributi. Unità di misura e descrizioni sono spesso memorizzate come attributi. In **Dimensioni**, consulta la lunghezza di ogni dimensione e individua una dimensione illimitata, come un asse temporale che può crescere con l’aggiunta di osservazioni. Apri **Attributi globali** per le informazioni sull’intero file, come titolo, fonte e convenzioni.

## Interpretare i valori memorizzati

**Valori memorizzati** mostra un campione dall’inizio di una variabile, nell’ordine del file. I valori appaiono come sono memorizzati. Per una variabile compattata, gli attributi possono descrivere come interpretare i numeri memorizzati usando `scale_factor`, `add_offset` e `_FillValue`. Questo visualizzatore legge le codifiche CDF-1 e CDF-2 di NetCDF Classic. NetCDF-4 e CDF-5 usano codifiche diverse.
