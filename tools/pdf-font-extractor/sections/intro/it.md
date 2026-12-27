## Come estrarre i font da un PDF

Scegli un PDF per trovare i programmi di font incorporati nelle risorse delle pagine e nei moduli nidificati. Scarica un file o salva più file insieme in uno ZIP. Lo strumento legge il PDF localmente senza installare o visualizzare i font. Estrai o riutilizza un font solo se la licenza e le tue autorizzazioni lo consentono.

Per esempio, due pagine possono fare riferimento allo stesso font incorporato: riceverai un file per quel flusso condiviso. Flussi separati con lo stesso nome di font ricevono nomi numerati diversi, così non si sovrascrivono nello ZIP.

## Cosa significa il prefisso di sottoinsieme?

Un nome come `ABCDEF+ExampleSans` suggerisce un sottoinsieme. Durante l’esportazione potrebbero essere stati salvati solo i glifi necessari a visualizzare il documento. L’estrazione non ripristina le lettere mancanti né ricostruisce la mappatura originale dei caratteri. Anche un file senza prefisso può essere incompleto.

- I file **TrueType e OpenType** usano `.ttf` o `.otf`. Un PDF può omettere tabelle necessarie alle applicazioni desktop. Esamina un file attendibile con il [visualizzatore di file di font](../font-file-viewer/).
- I programmi **CFF e Type 1** sono salvati come dati grezzi `.cff` e `.type1` per strumenti specializzati. Non vengono convertiti in OpenType né riconfezionati come file PFB.

## Perché mancano alcuni font?

Un PDF può fare riferimento ai font sul dispositivo del lettore, disegnare le lettere come tracciati o contenere una scansione. I font Type 3 definiscono i glifi con comandi di disegno PDF e non hanno un file di font separato. Controlla i riferimenti alle pagine e lo stato di incorporamento con il [controllo font PDF](../pdf-font-checker/). Per copiare le parole usa invece l’[estrattore di testo PDF](../pdf-text-extractor/).

L’estrattore supporta flussi di font non compressi e compressi con Flate. Ignora le codifiche non supportate e non apre PDF cifrati. I limiti sono 32 MiB per PDF, 2.000 pagine, 200 flussi di font distinti e 64 MiB di dati di font decodificati complessivi.
