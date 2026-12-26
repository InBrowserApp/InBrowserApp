## Generare numeri sequenziali per un foglio di calcolo

Inserisci inizio, fine e passo. Mantieni **Nuova riga** per incollare un numero per riga in una colonna. Scegli **Tabulazione** per una riga distribuita su più colonne. La virgola aggiunge una virgola e uno spazio tra gli elementi di una lista sulla stessa riga.

Per i numeri di serie, inserisci `007` come inizio, `012` come fine e `2` come passo. Aggiungi `INV-` come prefisso e `.txt` come suffisso. La lista contiene `INV-007.txt`, `INV-009.txt` e `INV-011.txt`. Ogni nome è testo. Il download li salva in un unico file TXT.

## Perché a volte manca l’ultimo numero?

La fine è un limite e compare solo se un passo la raggiunge. Da 10 a 1 con passo 2 si ottiene `10, 8, 6, 4, 2`. Mantieni il passo positivo in entrambe le direzioni. Estremi uguali producono un elemento.

## Mantenere gli zeri iniziali quando si incolla

Gli zeri iniziali di uno dei due estremi stabiliscono il numero minimo di cifre. Usa `001` per tre cifre o `1` per iniziare senza riempimento. Formatta le celle di destinazione come testo prima di incollare per conservare gli zeri.

Per numerare righe esistenti usa [Aggiungi numeri di riga](/it/tools/add-line-numbers/). Per valori casuali usa il [generatore di numeri casuali](/it/tools/random-number-generator/).
