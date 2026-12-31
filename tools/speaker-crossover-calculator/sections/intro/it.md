## Come calcolare un crossover passivo a due vie

Inserisci la frequenza di incrocio in hertz e l’impedenza di ciascun altoparlante in ohm. Se hai le curve di impedenza, usa come approssimazione il modulo dell’impedenza vicino alla frequenza di incrocio. L’impedenza nominale è un punto di partenza indicativo. La resistenza in corrente continua misurata con un multimetro può essere molto diversa.

Entrambi i rami si collegano alla stessa uscita dell’amplificatore. I due cerchi a sinistra di ogni schema sono i morsetti di ingresso. Il rettangolo a destra rappresenta l’altoparlante come una resistenza. Un induttore (L) in serie al woofer attenua le alte frequenze. Un condensatore (C) in serie al tweeter attenua le basse frequenze. I filtri del secondo ordine aggiungono un componente in parallelo a ciascun altoparlante.

## Quale filtro scegliere?

Un filtro del primo ordine ha una pendenza di 6 dB per ottava. Entrambi i filtri del secondo ordine hanno una pendenza di 12 dB per ottava. Queste pendenze si raggiungono in banda attenuata, lontano dall’incrocio. Alla frequenza di incrocio, l’attenuazione per via è di circa 3 dB per il filtro del primo ordine e per il Butterworth del secondo ordine. Per il Linkwitz–Riley del secondo ordine è di circa 6 dB per via.

Ad esempio, a 2.500 Hz con un woofer da 8 Ω e un tweeter da 6 Ω, un filtro Butterworth del secondo ordine richiede **0,7203 mH in serie e 5,627 µF in parallelo** per il woofer. Per il tweeter servono **7,503 µF in serie e 0,5402 mH in parallelo**.

## Formule e limiti pratici

Con pulsazione `ω = 2πf` e resistenza `R` del ramo, per il primo ordine si usa `L = R/ω` per il woofer e `C = 1/(ωR)` per il tweeter. Per il secondo ordine si usano `L = R/(ωQ)` e `C = Q/(ωR)` in ciascun ramo. Scegli `Q = 1/√2` per Butterworth e `Q = 0.5` per Linkwitz–Riley. Le formule restituiscono i valori in henry e farad.

Alla frequenza di incrocio, le due uscite ideali del secondo ordine sono sfasate di 180°. Con un Linkwitz–Riley del secondo ordine e altoparlanti allineati è comune invertire la polarità di un altoparlante. La polarità corretta dipende dalla risposta e dalla posizione degli altoparlanti. Controlla la frequenza minima di incrocio e la pendenza consigliate per il tweeter, i valori nominali dei componenti e il carico dell’amplificatore. Misura la risposta del diffusore finito perché l’impedenza, la sensibilità e la resistenza della bobina incidono sul risultato.

Usa il [calcolatore di reattanza](../reactance-calculator/) per verificare un componente a una data frequenza e il [calcolatore SPL per diffusori](../speaker-spl-calculator/) per stimare il livello sonoro al punto di ascolto.
