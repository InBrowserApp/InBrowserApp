## Come aprire un file NPY o NPZ online

Scegli o trascina qui un file NumPy `.npy` o `.npz`. Un file NPY contiene un solo array. Un file NPZ è un archivio ZIP di array NPY. Usa il selettore per passare da un array all’altro per nome, anche negli archivi creati con `numpy.savez_compressed`.

## Controllare le dimensioni, il tipo di dati e i valori

Le dimensioni (shape) indicano la lunghezza di ogni asse. Ad esempio, `[6, 4]` indica sei righe e quattro colonne. Il tipo di dati (dtype) è visualizzato come è memorizzato nel file. Usa l’anteprima per controllare un campione dei valori. Gli indici partono da zero e i valori seguono l’ordine di memorizzazione dichiarato, C per righe o Fortran per colonne.

## Formati e tipi di dati supportati

Il visualizzatore legge i formati NPY 1, 2 e 3 e mostra l’anteprima di interi standard, numeri in virgola mobile, numeri complessi, valori booleani e testo a larghezza fissa. Le intestazioni degli array forniscono anche i metadati degli array strutturati e degli array di oggetti Python. L’anteprima viene generata localmente e mostra solo una porzione dell’array selezionato. Per gli array di oggetti Python serializzati con pickle, il visualizzatore mostra solo i metadati dell’array.

[Specifica del formato NumPy NPY](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Documentazione degli archivi NumPy NPZ](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
