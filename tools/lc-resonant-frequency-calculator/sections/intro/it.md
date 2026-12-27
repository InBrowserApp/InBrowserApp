## Sintonizzare un circuito LC

Scegli la grandezza da calcolare e inserisci i due valori noti. Per esempio, un induttore da 10 µH e un condensatore da 100 pF risuonano a circa **5,033 MHz**. Per sintonizzare la bobina a **5 MHz**, seleziona capacità e inserisci 5 MHz e 10 µH. Il valore ideale è circa **101,32 pF**. Usa il [calcolatore di combinazioni di condensatori](../series-parallel-capacitor-calculator/) per provare i valori disponibili.

## Come funziona la risonanza LC?

L’energia passa tra il campo magnetico dell’induttore e il campo elettrico del condensatore. Alla risonanza i due [moduli delle reattanze](../reactance-calculator/) sono uguali. Un circuito LC serie ideale ha impedenza nulla alla risonanza, mentre un circuito LC parallelo ideale ha impedenza infinita.

- Frequenza di risonanza in hertz — `f = 1 / (2π√(LC))`
- Induttanza in henry — `L = 1 / ((2πf)²C)`
- Capacità in farad — `C = 1 / ((2πf)²L)`

Raddoppiare uno solo dei valori divide la frequenza per √2. Raddoppiarli entrambi la dimezza.

## Quanto possono variare la frequenza le tolleranze?

Scegli la tolleranza simmetrica di ogni componente oppure impostala a 0% per mantenere fisso il valore. Per 10 µH ±5% e 100 pF ±10%, la frequenza minima è circa **4,683 MHz** con entrambi i valori al massimo. La massima è circa **5,443 MHz** con entrambi al minimo.

Questi sono i limiti nel caso peggiore per il modello ideale. Quando si calcola un componente, l’intervallo usa il valore calcolato senza arrotondamento. Capacità parassita, perdite della bobina e carico possono modificare la risposta misurata. Per esaminare resistenza e larghezza di banda, usa il [diagramma di Bode RLC](../rc-rlc-bode-plot/).
