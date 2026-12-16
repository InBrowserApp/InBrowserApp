## Come mescolare due colori

Scegli due colori o incolla i rispettivi codici HEX. Sia `#09F` che `0099FF` danno lo stesso blu. Sposta il cursore per regolare la percentuale del secondo colore oppure seleziona un campione per provare una proporzione predefinita. Allo 0% ottieni il primo colore e al 100% il secondo.

Per schiarire lo sfondo di un pulsante, mescola un colore del tuo marchio con il bianco. Per scurirlo, prova con il nero. Verifica il contrasto con il testo prima di usare il risultato.

## Perché il risultato cambia a seconda del metodo

In **sRGB** si calcola la media ponderata dei valori codificati dei canali rosso, verde e blu. Mescolando `#FF0000` e `#0000FF` in parti uguali si ottiene `#800080` dopo l’arrotondamento. È un modo pratico per trovare il punto medio tra due codici RGB.

In **sRGB lineare** si converte ogni canale in intensità luminosa prima della miscelazione, poi si ricodifica il risultato. In parti uguali, il nero e il bianco danno `#BCBCBC` in sRGB lineare e `#808080` in sRGB. La differenza è più evidente quando i colori di partenza sono molto diversi.

## Quale valore copiare?

I codici HEX e RGB descrivono la stessa tinta unita con valori arrotondati a 8 bit per canale. Copia l’espressione CSS se vuoi modificare in seguito il metodo e le proporzioni. Ad esempio, `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` combina tre parti di rosso con una di blu. CSS può mantenere i valori frazionari dei canali fino al momento della visualizzazione.

Questo strumento mescola colori opachi sullo schermo. Sulla carta, le stesse proporzioni di pittura possono produrre un risultato diverso a seconda dei pigmenti e dell’illuminazione.
