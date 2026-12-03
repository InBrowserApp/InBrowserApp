## Verifica abbondanza e formato finito del PDF prima della stampa

Apri un PDF di stampa e imposta l’abbondanza minima richiesta dalla tipografia. Lo strumento controlla tutti e quattro i lati di ogni pagina e ne confronta larghezza e altezza a rifilo con quelle della prima pagina con riquadri misurabili. Attiva **Mostra le pagine da verificare** per trovare formati diversi, riquadri di stampa non definiti o lati con abbondanza insufficiente. Seleziona una pagina per vederne le misure e lo schema dei riquadri. Il PDF rimane nel browser.

## Cosa indicano i riquadri di pagina del PDF

Il **TrimBox** delimita il rifilo e determina il formato finito. Il **BleedBox** indica il limite esterno dell’abbondanza. Il **MediaBox** comprende l’intera pagina del PDF, inclusi eventuali crocini di taglio e lo spazio oltre l’abbondanza. Il **CropBox** delimita l’area che di norma viene mostrata nel visualizzatore PDF. Se manca il TrimBox o il BleedBox, il PDF usa il CropBox come valore predefinito, oppure il MediaBox se manca anche il CropBox. Lo strumento segnala i valori predefiniti, così puoi distinguere i riquadri impostati al momento dell’esportazione.

## Come leggere l’abbondanza su ogni lato

Un TrimBox di formato A4 (210 × 297 mm) centrato in un BleedBox di 216 × 303 mm lascia 3 mm di abbondanza su ogni lato. Se sposti uno dei due riquadri, i margini cambiano anche a parità di dimensioni. Confronta il margine di ciascun lato con quanto richiesto dalla tipografia. Lo schema mostra i confini dei riquadri. Apri il PDF e verifica che gli sfondi o le immagini proseguano nell’area di abbondanza dove la grafica deve arrivare fino al bordo.

Se trovi una pagina da correggere, modifica il formato o l’abbondanza nel file sorgente, esporta il PDF con i riquadri di stampa e controlla il nuovo file.

[Strumenti per la produzione di stampe in Adobe Acrobat](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
