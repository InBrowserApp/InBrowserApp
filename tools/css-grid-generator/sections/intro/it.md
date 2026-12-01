## Crea un layout CSS Grid

Parti da un layout di pagina, da una griglia di schede o da una griglia vuota. Imposta il numero di colonne e righe e regola la spaziatura tra le colonne e tra le righe. In **Dimensioni delle tracce**, assegna a ogni traccia la sua larghezza o altezza. Ad esempio, affiancando una barra laterale da `12rem` a una colonna di contenuto da `1fr`, lasci alla colonna tutto lo spazio rimanente.

## Posiziona gli elementi in aree della griglia con nome

Seleziona una cella vuota e poi l’angolo opposto del rettangolo. Seleziona la stessa cella due volte per usare una sola cella. Seleziona un’area esistente per rinominarla o rimuoverla. Il CSS generato usa `grid-template-areas` sul contenitore e `grid-area` su ciascun elemento. Ogni nome deve occupare un rettangolo, quindi ogni nuova area richiede celle libere.

## Copia il CSS e l’HTML nel tuo progetto

Copia il CSS nel foglio di stile e l’HTML nella pagina o nel componente. I nomi delle classi generati collegano gli elementi alle loro aree. Sostituisci il testo segnaposto con il tuo contenuto. Usa unità come `fr`, `rem` e `%`, oppure una dimensione di traccia come `minmax(8rem, 1fr)`, per adattare il layout al contenitore.

## Come funzionano le tracce e gli spazi

Una traccia è lo spazio occupato da una riga o da una colonna. Una traccia con unità `fr` riceve una quota dello spazio rimanente, mentre `auto` permette di adattarne le dimensioni al contenuto. La spaziatura separa tracce adiacenti. Usa il padding del contenitore quando ti serve spazio attorno all’intera griglia.
