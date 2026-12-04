## Aprire un file Arrow o Feather

Seleziona **Apri file di dati** o trascina un file `.arrow` o `.feather` nel visualizzatore. Sono supportati file e flussi Apache Arrow IPC. Feather v2 usa lo stesso formato di file Arrow IPC. Il visualizzatore legge dati non compressi e dati compressi con LZ4 o Zstandard. Se hai un file Feather v1, salvalo come Feather v2 nel programma che lo ha creato.

## Esplorare le righe e leggere lo schema

In **Dati**, usa i controlli di paginazione per esplorare i record. Seleziona una cella per visualizzarne il valore completo, inclusi testi lunghi, elenchi e record annidati. La tabella mostra i valori mancanti come `null`. In **Schema**, controlla il tipo di dati di ogni colonna, segui i campi rientrati nei tipi annidati e verifica se un campo può contenere valori null.

## Controllare numeri e timestamp in locale

Il visualizzatore conserva le cifre degli interi a 64 bit e dei numeri decimali. I timestamp con fuso orario sono visualizzati in UTC; il fuso orario originale e la precisione sono indicati nello schema. Il file viene decodificato da un worker del browser sul dispositivo. La dimensione del file che puoi aprire dipende dalla memoria disponibile nel browser.
