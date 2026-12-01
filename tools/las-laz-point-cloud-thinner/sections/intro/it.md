## Aprire una nuvola di punti LAS o LAZ

Apri un file `.las` o `.laz` ottenuto da un rilievo LiDAR, un volo con drone o una scansione 3D. LAZ è la versione compressa di LAS. Il numero di punti originali compare prima di avviare la riduzione. Usa l’esempio di terreno per provare entrambi i metodi sulla stessa nuvola.

## Scegliere come ridurre il numero di punti

**Mantieni un punto ogni N** campiona i punti nell’ordine in cui compaiono nel file. Con 4 vengono mantenuti il primo punto e poi un punto ogni quattro. Usa questo metodo per ottenere una riduzione prevedibile quando ti serve una nuvola più piccola da analizzare o visualizzare.

**Mantieni un punto per voxel** suddivide i punti in una griglia tridimensionale. Il primo punto originale di ogni cubo occupato viene mantenuto. Un voxel più grande rimuove più punti dalle aree dense. Inserisci la dimensione nell’unità delle coordinate del file. Una dimensione di 1 corrisponde a un cubo di un metro per lato se le coordinate di origine sono in metri.

## Esportare la nuvola ridotta in LAS

Confronta il numero di punti mantenuti e rimossi, poi scarica il risultato come file `.las` non compresso. Il file conserva le coordinate originali dei punti selezionati, la classificazione, l’intensità, il colore quando disponibile e gli attributi aggiuntivi. Il sistema di riferimento delle coordinate di origine viene conservato, se presente. Il numero di punti e l’estensione vengono ricalcolati. Il file LAS risultante può essere più grande del file LAZ compresso di origine.

## File LAS e LAZ supportati

Lo strumento supporta le versioni LAS da 1.0 a 1.4 con i formati dei punti 0–3 e 6–8. I formati dei punti con forme d’onda richiedono uno strumento che supporti questi dati. Se il file usa la modalità di compatibilità di LASzip, esportalo prima nel formato nativo dei punti LAS. L’elaborazione avviene sul tuo dispositivo. Le nuvole più grandi richiedono più tempo, ma puoi annullare l’elaborazione e modificare le impostazioni di campionamento in qualsiasi momento.
