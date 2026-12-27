## Quanta potenza riflette un ROS di 2:1?

Seleziona ROS e inserisci 2. Circa l’11,11% della potenza incidente viene riflessa. Per 100 W che arrivano alla porta dell’antenna, circa 11,11 W tornano indietro e 88,89 W sono accettati. La perdita per disadattamento è circa 0,512 dB. Parte della potenza accettata può diventare calore, quindi questa misura da sola non indica la potenza irradiata.

## Perdita di ritorno e S11 hanno segni opposti

Un analizzatore di reti che mostra S11 in modulo logaritmico indica −20 dB dove una scheda tecnica può specificare 20 dB di perdita di ritorno. Scegli la misura disponibile e mantieni il segno. Entrambe danno un modulo del coefficiente di riflessione di 0,1, un ROS di circa 1,22:1 e solo l’1% di potenza riflessa. Una maggiore perdita di ritorno significa minore riflessione.

## Convertire misure RF

Per una porta passiva con impedenza di riferimento reale, sia `r = |Γ|` l’ampiezza della tensione riflessa divisa per quella incidente. La frazione di potenza riflessa è `r²`. Il rapporto d’onda stazionaria di tensione è `(1 + r) / (1 − r)`. La perdita di ritorno è `−20 log₁₀(r)` dB e quella per disadattamento è `−10 log₁₀(1 − r²)` dB.

Un adattamento perfetto dà ROS 1:1 e perdita di ritorno infinita. Con riflessione totale il ROS è infinito e la perdita di ritorno è zero. Usa 0% o 100% di potenza riflessa per verificare questi limiti. Confronta misure alla stessa frequenza e piano di riferimento. Una linea con perdite può nascondere un cattivo adattamento dell’antenna. Quando [accordi un dipolo](/it/tools/dipole-antenna-length-calculator/), un ROS basso da solo non prova la risonanza né rivela il segno della [reattanza](/it/tools/reactance-calculator/).
