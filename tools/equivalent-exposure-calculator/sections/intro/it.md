## Come cambiare il tempo di scatto senza scurire la foto

Parti da uno scatto che ti soddisfa. A f/8, 1/125 s e ISO 100, un corridore potrebbe apparire mosso. Scegli ISO come valore da calcolare, mantieni f/8 e imposta il nuovo tempo a 1/500 s. L’esposizione più breve lascia entrare un quarto della luce. Portare gli ISO a 400 ripristina una luminosità simile, ma può rendere più visibile il rumore.

In alternativa, mantieni ISO 100 e apri l’obiettivo a f/4. Entra così quattro volte più luce al secondo e la profondità di campo si riduce. Prova il [simulatore di profondità di campo](../depth-of-field-simulator/) per vedere quanta parte della scena resta nitida.

## Come si calcola l’esposizione equivalente

Per una scena stabile, il calcolatore mantiene costante `t × ISO / N²`. Qui `t` è il tempo di scatto in secondi e `N` è il numero f. Gli ISO cambiano il modo in cui la fotocamera rende la luce catturata. Non aumentano la luce che arriva al sensore.

Il valore di esposizione di riferimento normalizzato a ISO 100 è `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Una variazione di uno stop raddoppia o dimezza la luminosità.

## Perché l’impostazione più vicina è diversa?

Le ghiere usano valori arrotondati come f/5,6. Il calcolatore usa i numeri mostrati e sceglie l’impostazione comune più vicina confrontando gli stop. Una differenza positiva indica una foto più chiara e una negativa una foto più scura. Fotocamera e obiettivo potrebbero offrire un intervallo più limitato.

Mantieni invariati illuminazione e filtri. Per una lunga esposizione con un nuovo filtro a densità neutra, usa il [calcolatore per filtri ND](../nd-filter-calculator/).
