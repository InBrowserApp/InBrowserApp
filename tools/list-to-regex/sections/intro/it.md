## Trasformare una colonna di testo in una regex

Incolla un valore per riga da un foglio di calcolo, un elenco di parole chiave o un report. Il generatore tratta ogni voce come testo letterale. Ignora le righe vuote, rimuove i duplicati esatti e mantiene le differenze tra maiuscole e minuscole. Disattiva la rimozione degli spazi se quelli iniziali o finali sono importanti. L’elenco rimane nel browser.

Usalo per filtrare un report in base a più pagine di destinazione, trovare un insieme di ID prodotto o raggruppare varianti di scrittura di un marchio. Per una singola riga separata da virgole, usa prima il [convertitore di elenchi](../comma-separated-list-converter/) per mettere ogni voce su una riga.

## Come funziona il pattern

Prova l’esempio con `v1.2`, `C++` e `A|B`. La ricerca di valori interi produce `^(?:v1\.2|C\+\+|A\|B)$`. Le barre verticali senza escape separano le alternative. Le barre inverse rendono letterali il punto, i segni più e la barra in `A|B`. Il gruppo non catturante applica entrambe le ancore a tutte le alternative.

- **Valore intero** usa `^` e `$`. Trova `v1.2`, ma non `v1x2` o `v1.20`.
- **Contiene** omette entrambe le ancore, così una ricerca può trovare `C++` in `Learn C++ today`.
- **Inizia con** mantiene solo `^`. Usalo per prefissi di percorso come `/shop/`.
- **Termina con** mantiene solo `$`. Usalo per estensioni come `.pdf`.

Le voci più lunghe vengono prima, così una ricerca di `cat` e `catalog` può trovare tutto `catalog`. La lunghezza del pattern conta le unità di codice UTF-16, inclusi escape e ancore.

## Dove incollare il risultato

Copia il pattern in un campo regex o nel [tester regex](../regex-tester-replacer/). Il risultato non include barre delimitatrici né flag. Per cercare sottostringhe, scegli un’operazione di ricerca nello strumento di destinazione. Uno strumento che confronta sempre l’intero campo richiede comunque una corrispondenza completa. La distinzione tra maiuscole e minuscole e il comportamento su più righe dipendono dalla destinazione.

Se inserisci il pattern in una stringa tra virgolette nel codice sorgente, segui le regole di escape del linguaggio. Per esempio, un punto letterale è `\.` in un campo regex e `"\\."` in una stringa JSON. Alcuni servizi limitano la lunghezza del pattern: se un elenco lungo viene rifiutato, prova un gruppo più piccolo.
