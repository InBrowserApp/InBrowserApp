## Come creare una rosa dei venti da un foglio di calcolo?

Incolla un’osservazione per riga, indicando prima la direzione del vento e poi la velocità. La riga `270;4` indica vento da ovest (W) a una velocità di 4 nell’unità scelta. Sia 0° sia 360° indicano il nord. Se i dati indicano la direzione verso cui soffia il vento, aggiungi 180° e sottrai 360° se il risultato è pari o superiore a 360°.

Scegli l’unità dei dati e inserisci le soglie nella stessa unità. Cambiare l’etichetta non converte i valori. Per ottenere percentuali che rappresentino frazioni di tempo, usa osservazioni a intervalli regolari. Ogni riga ha lo stesso peso, quindi i periodi con rilevazioni più frequenti incidono di più.

## Come leggere le direzioni e le classi di velocità?

Ogni raggio punta verso la direzione di provenienza del vento. La lunghezza indica la frequenza dei venti da quel settore. I segmenti colorati suddividono il raggio per classi di velocità, con le velocità più basse vicino al centro. Usa la distanza fra gli anelli per leggere le percentuali.

Con otto settori, il nord va da 337,5° a 360° e da 0° fino a 22,5° esclusi. A 22,5° esatti si passa al nord-est (NE). Con sedici settori da 22,5° ciascuno, il primo confine in senso orario a partire da nord si trova a 11,25°.

## Come incidono le calme sulle percentuali?

Nell’esempio le velocità inferiori a 1 m/s sono considerate calme. La prima classe parte da 1 m/s, la seconda da 3 m/s e la terza da 6 m/s. Puoi modificare queste soglie. Una velocità uguale a una soglia rientra nella classe che inizia da quel valore. Se la soglia di calma è zero, solo la velocità nulla conta come calma. Scrivi `;0` per indicare una calma senza direzione.

Con otto settori, cinque delle 20 osservazioni indicano vento da ovest. Il raggio verso ovest raggiunge quindi il 25%. Le due calme rappresentano il 10% e i raggi insieme coprono il restante 90%. Scarica il CSV per controllare i conteggi per classe di velocità e la frequenza di ogni direzione.
