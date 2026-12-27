## Quante scorte di sicurezza mantenere?

Le scorte di sicurezza sono una riserva aggiuntiva per un articolo, utile se la domanda aumenta o la consegna richiede più tempo. Usa sempre le stesse unità e la stessa base temporale per domanda e tempi di consegna, ad esempio i giorni di calendario. Includi i giorni senza domanda. Le vendite durante una rottura di stock possono sottostimare la domanda reale.

## Metodo del massimo e della media

Sottrai la domanda prevista durante il tempo di consegna dalla quantità necessaria se la domanda giornaliera massima durasse per tutto il tempo di consegna più lungo.

`Scorte di sicurezza = domanda giornaliera massima × tempo massimo di consegna − domanda giornaliera media × tempo medio di consegna`

Esempio: un negozio vende in media 40 unità al giorno, con un massimo di 60. Le consegne richiedono in media 9 giorni e fino a 12 giorni. La riserva è `60 × 12 − 40 × 9 = 360` unità. Aggiungendo 360 unità di domanda prevista si ottiene un punto di riordino di 720. Il metodo può sovrastimare la riserva se i massimi coincidono raramente. Non garantisce un livello di servizio.

## Scorte di sicurezza per livello di servizio

Un livello di servizio per ciclo del 95% mira a circa 95 cicli di rifornimento su 100 senza rotture di stock. Il tasso di riempimento misura invece la quota di unità fornite immediatamente. Il calcolatore usa un’approssimazione normale unilaterale.

`Scorte di sicurezza = z × √(L × σD² + D² × σL²)`

`D` è la domanda giornaliera media e `L` il tempo medio di consegna in giorni. Usa il [calcolatore della deviazione standard](../standard-deviation-percentile-calculator/) sulla domanda giornaliera per `σD` e sui tempi di consegna per `σL`. Con un tempo fisso di 9 giorni, una deviazione standard giornaliera di 8 e un obiettivo del 95%, la riserva è circa `1.645 × 8 × √9`, arrotondata per eccesso a 40 unità.

Il modello presuppone domande giornaliere indipendenti con medie stabili e un tempo di consegna indipendente dalla domanda. Verifica il risultato rispetto alle carenze effettive, soprattutto per articoli stagionali o venduti raramente. Con revisione continua, confronta la posizione di magazzino con il [punto di riordino](../reorder-point-calculator/). Per decidere quanto ordinare usa il [calcolatore EOQ](../eoq-calculator/).
