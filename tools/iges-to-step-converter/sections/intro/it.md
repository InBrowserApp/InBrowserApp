## Convertire un modello IGES in STEP

Apri un file `.igs` o `.iges`, oppure seleziona **Prova un esempio IGES**. Il convertitore carica il motore CAD Open CASCADE all’avvio della conversione e crea un file `.step`, noto anche come STP. Seleziona **Scarica STEP** per importarlo in un programma CAD o inviarlo a chi usa STEP. Il modello resta sul tuo dispositivo.

IGES e STEP sono formati neutri per lo scambio di modelli CAD tra programmi. STEP salva curve, superfici, gusci e solidi trasferibili come geometria CAD. L’esportazione riguarda la geometria e la topologia. La cronologia delle operazioni CAD e le annotazioni dei disegni IGES rimangono nel file originale.

## Conservare le dimensioni reali

Il convertitore legge l’unità di lunghezza dichiarata nel file IGES e scrive le coordinate STEP in millimetri. Una parte larga 2 pollici mantiene le dimensioni e risulta larga 50,8 mm nel file esportato. Le superfici aperte di un file IGES possono essere esportate come superfici. I corpi solidi trasferiti correttamente restano solidi.

## Esaminare lo STEP convertito

Apri il file scaricato nel [Visualizzatore STEP](../step-viewer/) per controllare la forma e le dimensioni d’ingombro. Usa il [Visualizzatore IGES](../iges-viewer/) per esaminare il file originale prima della conversione. Se ti serve un modello leggero da mostrare sul web, il [Convertitore da STEP a GLB](../step-to-glb-converter/) può trasformare lo STEP in una mesh. [Documentazione Open CASCADE sullo scambio di dati](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
