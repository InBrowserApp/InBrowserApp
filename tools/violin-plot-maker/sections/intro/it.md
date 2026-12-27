## Come creo un grafico a violino da un foglio di calcolo?

Disponi ogni gruppo in una colonna separata. Per esempio, confronta i tempi di consegna su tre percorsi, tutti espressi in minuti. Le osservazioni sulla stessa riga non devono necessariamente essere appaiate. Per i campioni più piccoli lascia vuote le celle rimanenti e mantieni i separatori. Uno zero conta come osservazione.

Incolla le colonne e attiva l’opzione per i nomi dei gruppi se hai incluso una riga di intestazione. Usa il separatore decimale della lingua della pagina, in italiano la virgola. Per un CSV con campi separati da virgole, seleziona esplicitamente «Virgola». Se i numeri contengono virgole decimali, separa le colonne con tabulazioni o punti e virgola.

## Come interpreto la forma del violino?

I due lati rappresentano in modo speculare una stima levigata della densità. Le zone più larghe indicano una maggiore concentrazione di valori vicini. La scala verticale è comune a tutti i gruppi. Ogni curva viene ridimensionata separatamente fino a raggiungere la stessa larghezza massima. Per confrontare le numerosità dei campioni, leggi i numeri sotto i gruppi.

Il punto bianco indica la mediana. La barra scura si estende dal primo al terzo quartile. Come nel [generatore di box plot](../box-plot-maker/), i quartili si calcolano per interpolazione lineare tra le osservazioni ordinate. Per i valori 1, 2, 3 e 4, la mediana è 2,5 e il primo e il terzo quartile sono rispettivamente 1,75 e 3,25.

## Come regolo la levigatura?

Il grafico usa un nucleo gaussiano per ogni osservazione. Per impostazione predefinita, a ogni gruppo si applica la regola di Scott. La larghezza di banda è la deviazione standard campionaria della colonna divisa per la radice quinta della numerosità del campione. Le curve si fermano al minimo e al massimo osservati.

Dimezza la larghezza di banda per vedere più dettagli o raddoppiala per attenuare le piccole ondulazioni. Un picco che scompare con una lieve modifica può dipendere dalla levigatura. Per i campioni piccoli, visualizza le singole osservazioni. Se tutti i valori di un gruppo sono identici, compare solo un indicatore.
