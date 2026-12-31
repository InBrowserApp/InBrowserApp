## Esportare una libreria o una playlist in XML

In Musica sul Mac, scegli **File → Libreria → Esporta libreria**. Per esportare una sola playlist, selezionala, scegli **File → Libreria → Esporta playlist** e imposta XML come formato. Puoi anche aprire una vecchia copia di backup di iTunes Music Library.xml. Se hai un database .itl di iTunes o un pacchetto .musiclibrary, devi prima esportarlo in XML.

Scegli il file XML, controlla i brani nell’anteprima e scarica il CSV. Non occorre accedere al proprio account né avere i file audio. Per una playlist M3U o M3U8 usa il [convertitore M3U in CSV](../m3u-to-csv-converter/).

## Perché il numero di righe può cambiare?

Se scegli tutti i brani, il CSV contiene una riga per ogni voce del dizionario Tracks, nell’ordine del file XML. Se scegli una playlist, le righe seguono l’ordine degli ID dei brani nella playlist. Ad esempio, gli ID 42, 7 e 42 generano tre righe anche se i brani distinti sono solo due. I riferimenti ai brani mancanti vengono conteggiati e saltati. Per le playlist smart si usano gli elementi salvati nel file esportato senza applicare di nuovo le regole.

## Leggere il CSV in Excel

Ordina i brani per numero di riproduzioni per trovare quelli che ascolti più spesso o per data di aggiunta per vedere gli ultimi arrivati in libreria. Un campo vuoto indica che il dato manca nel file esportato. Una valutazione di 80 sulla scala 0–100 corrisponde a quattro stelle su cinque. La durata è in millisecondi, quindi 180000 equivale a tre minuti.

Importa il CSV in UTF-8 con la virgola come separatore e tratta gli ID come testo. Un apostrofo protegge le celle che sembrano formule. I percorsi locali sono esclusi, ma la cronologia di ascolto può rivelare informazioni personali. Controlla il file prima di condividerlo o [converti il CSV in una cartella di lavoro di Excel](../csv-to-xlsx-converter/).
