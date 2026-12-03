## Aprire un file HDF5

Seleziona **Apri file HDF5** o trascina un file `.h5` o `.hdf5` nel visualizzatore. HDF5 memorizza dati scientifici e ingegneristici in una gerarchia di gruppi e set di dati. Espandi un gruppo in **Contenuto del file** per trovare i suoi set di dati, oppure seleziona il gruppo radice per esaminare gli attributi del file.

## Leggere attributi e sezioni di array

Seleziona un set di dati per visualizzarne il tipo di dati e la forma. Usa **Attributi** per esaminare metadati come unità di misura, etichette e descrizioni insieme ai valori memorizzati. La scheda **Dati** mostra una piccola parte dell’array. Per array con tre o più dimensioni, inserisci l’indice di ogni asse precedente e usa **Prima riga** e **Prima colonna** per scegliere un intervallo nelle ultime due dimensioni. Seleziona **Leggi sezione** per aggiornare la tabella. Gli indici partono da zero.

## Esplorare il file in locale

Il visualizzatore viene eseguito in un worker del browser e legge le parti selezionate del file sul tuo dispositivo. Può leggere i comuni dati HDF5 numerici, testuali e composti, inclusi i set di dati compressi con gzip. I collegamenti ad altri file mostrano le rispettive destinazioni. I set di dati che richiedono un filtro aggiuntivo o dati in un altro file potrebbero mostrare solo i metadati.
