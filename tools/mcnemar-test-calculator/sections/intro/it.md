## Quando usare il test di McNemar

Usa questo test quando ogni persona o elemento ha due risultati sì/no, per esempio le risposte alla stessa domanda prima e dopo un corso. Le coppie devono essere indipendenti tra loro. Includi solo coppie complete. I totali separati dei due momenti non indicano quante persone hanno cambiato risposta.

Puoi anche confrontare due classificatori sullo stesso insieme di test. Usa il primo modello per le righe e il secondo per le colonne. Conta una previsione corretta come sì e un errore come no. Una [matrice di confusione](../confusion-matrix-calculator/) separata per ogni modello non indica se hanno sbagliato sugli stessi casi.

## Come inserire una tabella appaiata

Incolla queste due righe in una cella qualsiasi o carica l’esempio. La prima riga contiene le persone che hanno risposto sì prima. La prima colonna contiene quelle che hanno risposto sì dopo.

```text
18  2
12  18
```

Su 50 persone, 18 hanno risposto sì entrambe le volte e 18 no entrambe le volte. Due sono passate da sì a no e 12 da no a sì. La percentuale di sì è salita dal 40% al 60%, un aumento di 20 punti percentuali.

## Come si calcola il valore p esatto

Sia `b` il numero di passaggi da sì a no e `c` quello da no a sì. Sotto l’ipotesi nulla di proporzioni marginali uguali, le due direzioni sono ugualmente probabili tra le coppie cambiate. Con `X ~ Binomial(b + c, 0.5)`, il valore p bilaterale è `min(1, 2 × P(X ≤ min(b, c)))`.

Qui sono cambiate 14 coppie e il conteggio minore è 2, ottenendo `p ≈ 0.01294`. Questo risultato è un’evidenza contro l’uguaglianza delle proporzioni. Non dimostra che il corso abbia causato il cambiamento. Se nessuno cambia, il calcolatore mostra le percentuali e lascia vuoto il valore p.

Il test esatto funziona anche con poche coppie discordanti. Un software che usa un’approssimazione chi quadrato, con o senza correzione di continuità, può dare un risultato diverso. Per due gruppi indipendenti con risultati binari, usa il [test esatto di Fisher](../fishers-exact-test-calculator/). Per misurazioni numeriche appaiate, considera il [test t per dati appaiati](../paired-t-test-calculator/).
