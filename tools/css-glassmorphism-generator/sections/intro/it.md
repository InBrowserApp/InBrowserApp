## Creare un pannello in vetro smerigliato con CSS

Scegli una tinta chiara o scura, poi regola sfocatura e opacità sull’immagine di esempio o su una foto del tuo dispositivo. Per una scheda sopra una foto ricca di dettagli, prova 16 px di sfocatura e il 60% di opacità della tinta. Aumentando l’opacità si nasconde una parte maggiore dello sfondo. Al 100% il pannello è pieno e la sfocatura non ha effetti visibili.

Copia il CSS nel tuo foglio di stile e aggiungi `class="glass-panel"` a una scheda o barra di navigazione. Definisci la spaziatura interna e la disposizione nei tuoi stili. Metti una foto o un [gradiente CSS](/it/tools/css-gradient-generator/) dietro il pannello. L’immagine di anteprima rimane nel browser e non è inclusa nel CSS copiato.

## Perché il testo è nitido ma lo sfondo è sfocato?

La proprietà `backdrop-filter` modifica i pixel dietro il pannello. Uno sfondo traslucido li lascia intravedere, mentre testo e icone del pannello rimangono nitidi. Applicare `opacity` all’intero elemento renderebbe meno visibile anche il contenuto. Per sfocare l’immagine stessa, usa il [generatore di filtri CSS](/it/tools/css-filter-generator/).

Un colore uniforme non contiene dettagli da sfocare. Se l’effetto non appare, controlla che il pannello si sovrapponga allo sfondo e che un elemento padre con una propria opacità o un filtro non limiti l’area di sfondo. La sfocatura è un effetto visivo e non nasconde in modo sicuro i contenuti sensibili.

## Controllare il fondo alternativo e il contrasto del testo

La regola inizia con uno sfondo pieno. I browser che supportano i filtri dello sfondo applicano l’effetto vetro, a meno che una preferenza supportata per la trasparenza ridotta non richieda un pannello pieno. Attiva l’anteprima del fondo pieno per confrontare le due versioni senza modificare il codice.

Controlla la leggibilità sulle aree più chiare e più scure, soprattutto se il pannello si muove durante lo scorrimento. Per il testo normale, punta a un rapporto di contrasto di almeno 4,5 a 1. Campiona lo sfondo visualizzato dietro il testo e verificalo con il [controllo del contrasto dei colori](/it/tools/color-contrast-checker/).
