## Come si legge un grafico Q-Q normale?

Incolla una colonna di misure o di residui di un modello nel campione A. L’asse verticale mostra le osservazioni ordinate e quello orizzontale i quantili corrispondenti della distribuzione normale standard. Se i punti sono vicini a una retta, la forma della distribuzione è nel complesso compatibile con una normale.

Nell’esempio, alla mediana 6 corrisponde il quantile teorico 0. L’osservazione massima, 15, si trova sopra la retta di riferimento. Il valore è più alto di quanto suggerisca la dispersione nella parte centrale. Controlla il dato originale e cerca eventuali regolarità nei punti vicini prima di considerare anomala un’osservazione. Il solo grafico Q-Q non dimostra la normalità.

## Come si calcolano i quantili della normale e la retta di riferimento?

Al rango i tra n valori ordinati si assegna la probabilità `(i − a) / (n + 1 − 2a)`. Come nella funzione `ppoints` di R, a vale 3/8 fino a 10 osservazioni incluse e 1/2 per campioni più grandi. L’inversa della funzione di ripartizione della normale standard trasforma ogni probabilità in una coordinata orizzontale. Altre convenzioni possono spostare leggermente i punti nelle code.

La retta passa per i due punti che associano il primo e il terzo quartile teorico ai corrispondenti quartili campionari. Nell’esempio questi ultimi valgono 4 e 8. Si calcolano per interpolazione lineare tra ranghi consecutivi. I valori ripetuti restano nel campione e possono formare gradini orizzontali. Se i quartili coincidono, la retta non viene tracciata.

## Come confrontare due campioni di dimensioni diverse?

Usa la stessa unità per entrambi i campioni. A è sull’asse orizzontale e B su quello verticale. Le liste vengono ordinate separatamente. Se hanno la stessa lunghezza, si abbinano i due minimi, poi i due valori successivi e così via. Altrimenti il numero di coppie è determinato dalla lista più corta. Nella più lunga si interpola linearmente tra ranghi consecutivi, dal minimo allo 0% al massimo al 100%.

Nell’esempio la seconda delle sei coppie corrisponde al 20%. A vale 3,6 e B vale 4. Il punto si trova sopra `y = x` perché in quella posizione B è maggiore. Uno spostamento quasi parallelo suggerisce una differenza di posizione, mentre un cambio di pendenza suggerisce una differenza di dispersione. Il CSV include tutte le coppie, anche quando più punti si sovrappongono.
