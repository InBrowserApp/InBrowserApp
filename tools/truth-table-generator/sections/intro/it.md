## Genera una tavola di verità da una formula

Inserisci un’espressione con lettere singole da A a Z. Maiuscole e minuscole indicano la stessa variabile. Il generatore elenca tutte le combinazioni con colonne in ordine alfabetico, `0` per falso e `1` per vero. Con n variabili distinte ci sono 2ⁿ righe: tre variabili ne danno otto.

Per esempio, `P → Q` è falsa solo quando P è vera e Q è falsa. Carica l’esempio `(P → Q) ↔ (¬P ∨ Q)`. I due lati coincidono in ogni riga, quindi il risultato è sempre vero. Mostra le colonne intermedie per confrontarli. Copia le colonne visibili come testo separato da tabulazioni per incollarlo in un foglio di calcolo.

## Operatori logici e ordine di valutazione

Usa i pulsanti o digita le seguenti scorciatoie, dalla precedenza maggiore alla minore.

- **Negazione** — `¬`, `!`, `~` o `NOT` inverte il valore di verità.
- **Congiunzione** — `∧`, `&`, `&&` o `AND` richiede entrambe le entrate vere.
- **OR esclusivo** — `⊕`, `^` o `XOR` è vero quando le entrate differiscono.
- **Disgiunzione** — `∨`, `|`, `||` o `OR` richiede almeno un’entrata vera.
- **Implicazione** — `→`, `->` o `=>` è falsa solo con premessa vera e conclusione falsa.
- **Equivalenza** — `↔`, `<->`, `<=>` o `IFF` è vera quando i due valori coincidono.

Le parentesi modificano l’ordine. L’implicazione si associa a destra: `P → Q → R` significa `P → (Q → R)`. Separa gli operatori scritti dalle lettere con spazi. Scrivi `A AND B` invece di `AB`.

## Come leggere il risultato

Una **tautologia** come `P ∨ ¬P` è sempre vera. Una **contraddizione** come `P ∧ ¬P` è sempre falsa. Una **contingenza** come `P ⊕ Q` ha righe vere e false.

Se hai già i valori di uscita e vuoi un’espressione più semplice, usa il [risolutore di mappe di Karnaugh](/it/tools/karnaugh-map-solver/). Per provare un circuito con porte e interruttori, usa il [simulatore di circuiti logici](/it/tools/logic-circuit-simulator/).
