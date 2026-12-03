## Aprire un’immagine FITS

Seleziona **Apri file FITS** oppure trascina un file `.fits`, `.fit` o `.fts` sul visualizzatore. FITS è un formato standard per memorizzare osservazioni astronomiche. Un file può contenere più unità di intestazione e dati (HDU), per esempio un’immagine scientifica, un’immagine dell’incertezza o una tabella. Seleziona **Prova un esempio** per aprire un’osservazione del telescopio spaziale Hubble. Il tuo file rimane nel browser. [Esempio Hubble NICMOS della NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Regolare l’intervallo di grigi

**Intervallo automatico** stima i punti del nero e del bianco dal 1º e dal 99º percentile dei pixel visualizzati. Per un intervallo più ampio, seleziona **Intervallo completo**. Inserisci i valori di **Punto del nero** e **Punto del bianco** per evidenziare i dettagli in un intervallo più ristretto. Questi valori usano la scala dei pixel definita da `BSCALE` e `BZERO`, se presenti. Con **Lineare**, variazioni uguali del valore dei pixel producono variazioni uguali di luminosità. **Asinh** dà più spazio alle strutture deboli comprimendo i valori più luminosi.

## Esaminare un’intestazione FITS o un cubo di immagini

Scegli una **HDU** per passare dai dati primari alle estensioni. Apri **Intestazione FITS** per cercare dettagli dell’osservazione e metadati come `OBJECT`, `EXPTIME`, `BUNIT` o parole chiave WCS. Usa **Piano immagine** per scorrere un cubo tridimensionale. L’anteprima supporta dati immagine FITS non compressi a due e tre dimensioni. Le immagini grandi vengono campionate per l’anteprima. Le tabelle e le HDU compresse per riquadri possono essere esaminate tramite le rispettive intestazioni. [Standard del formato FITS](https://fits.gsfc.nasa.gov/fits_standard.html)
