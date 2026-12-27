## Convertire angolo e velocità di otturazione

Scegli la frequenza di registrazione della fotocamera. Inserisci l’angolo di otturazione per trovare il tempo di esposizione, oppure seleziona la velocità dell’otturatore e inserisci una frazione come `1/50` per trovare l’angolo. Il confronto mostra come mantenere lo stesso angolo cambiando frequenza. Usa l’impostazione disponibile più vicina e verifica l’angolo effettivo se la velocità esatta non è disponibile.

Un otturatore rotante a pellicola espone ogni fotogramma attraverso un’apertura misurata in gradi. Le fotocamere digitali usano la stessa convenzione per descrivere la parte di ogni intervallo in cui viene raccolta luce.

- Tempo di esposizione in secondi = angolo di otturazione ÷ (360 × fotogrammi al secondo).
- Angolo di otturazione = tempo di esposizione in secondi × fotogrammi al secondo × 360.

A 24 fps, `1/50` s dà 172,8°. A 25 fps la stessa velocità dà 180°. Un angolo di 360° copre un intero intervallo ed è il limite massimo di questo calcolo. La lettura della fotocamera può limitare l’esposizione massima disponibile.

## Cosa significa la regola dell’otturatore a 180°?

A 180° l’otturatore è aperto per metà di ogni intervallo. A 24 fps sono `1/48` s, circa 20,83 ms; a 60 fps sono `1/120` s. Se registri a 120 fps e riproduci a 24 fps per ottenere un rallentatore, usa **120 fps** nel calcolatore. Con un angolo di 180° servono quindi `1/240` s.

Un angolo minore riduce la sfocatura del movimento e fa entrare meno luce. Uno maggiore produce più sfocatura alla stessa frequenza. La regola dei 180° è un punto di partenza. Prova con le luci effettive: la regolazione dei LED e le luci alimentate dalla rete possono causare sfarfallio anche a 180°.

## Frequenze dei fotogrammi frazionarie

I preset 23,976, 29,97 e 59,94 fps usano `24000/1001`, `30000/1001` e `60000/1001` fps. Una frequenza personalizzata usa il valore inserito. Ad esempio, 180° con il preset 23,976 dà circa `1/47,952` s.

Usa il [calcolatore di timecode SMPTE](/it/tools/timecode-calculator/) per convertire i numeri dei fotogrammi in posizioni sulla timeline. Se l’immagine è troppo luminosa alla velocità scelta, il [calcolatore di filtri ND](/it/tools/nd-filter-calculator/) mostra quanta luce lascia passare un filtro.
