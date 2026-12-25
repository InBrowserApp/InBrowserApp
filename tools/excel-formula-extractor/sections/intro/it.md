## Trovare formule in una cartella Excel

Scegli un file XLSX o XLSM per elencare le formule delle celle, incluse quelle nei fogli nascosti. Limita l’elenco a un foglio o cerca testo come `SUM(`, `#REF!` o un indirizzo di cella. La ricerca trova parti della formula o dell’indirizzo. Non traccia le dipendenze.

Per esempio, se un budget mostra `1500` in `B4`, puoi controllare se contiene `=SUM(B2:B3)`. Un totale inserito manualmente non appare nell’elenco. Usa il [visualizzatore di fogli di calcolo](../xlsx-viewer/) per esaminare le celle vicine o [Confronta cartelle Excel](../compare-excel-workbooks/) per verificare le modifiche tra versioni.

## Copiare una formula o esportare le corrispondenze

Copia una formula con il suo `=` iniziale. Incollarla in un foglio di calcolo può eseguirla, quindi controllala prima. Il CSV include tutte le corrispondenze, anche quelle sotto l’elenco visibile. Aggiunge un apostrofo iniziale al testo della formula per esaminarlo come testo.

## Come leggere i risultati salvati

La cartella rimane nel browser. Lo strumento non esegue macro né ricalcola formule. I risultati salvati possono mancare o essere obsoleti. Per aggiornarli, ricalcola e salva la cartella in Excel.

Le formule usano nomi di funzioni e separatori del file, che possono differire dalle impostazioni di Excel. Le formule condivise vengono ricostruite: controlla il testo tra virgolette come `"Q1"` che somiglia a un indirizzo di cella. Le formule matriciali possono apparire solo nella cella iniziale. L’elenco esclude nomi definiti e regole di formattazione condizionale.
