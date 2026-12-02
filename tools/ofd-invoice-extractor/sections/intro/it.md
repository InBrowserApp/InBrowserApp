## Come estrarre i dati da una fattura OFD

Scegli o trascina una fattura IVA cinese in formato `.ofd`. Il browser legge i dati strutturati all’interno del file e mostra i dati della fattura. Seleziona **Copia i dati** per incollare le etichette e i valori visualizzati in un’altra app. Seleziona **Scarica JSON** per salvare un file da usare in uno script o in un altro sistema. La fattura resta sul tuo dispositivo.

## Quali campi della fattura sono disponibili?

Il risultato può includere il numero della fattura e, se presente, il codice della fattura. Può mostrare anche la data di emissione, i nomi e gli identificativi fiscali dell’acquirente e del venditore, l’importo al netto dell’imposta, l’importo dell’imposta e il totale imposta inclusa. Vengono mostrati i campi disponibili nella fattura. Il JSON salva i valori come testo per mantenere gli zeri iniziali dei numeri di fattura e le cifre decimali degli importi.

## Quali fatture OFD puoi usare?

Usa una fattura IVA cinese originale il cui file OFD contenga l’XML della fattura oppure tag strutturati che facciano riferimento al suo testo. L’estrazione richiede questi dati e non può usare file composti solo da immagini. Alcune fatture interamente digitali vengono consegnate come file XML separati. Lo strumento apre i file OFD ed estrae i campi dell’intestazione, senza verificare le firme elettroniche o leggere le righe della fattura.

Usa il [visualizzatore OFD](../ofd-viewer/) per leggere la fattura così come appare sulla pagina, oppure [converti OFD in PDF](../ofd-to-pdf-converter/) per condividere una copia a impaginazione fissa.
