## Come invertire il testo

Incolla il testo e scegli cosa invertire. Il risultato si aggiorna mentre scrivi. Usa **Copia risultato** per incollarlo in un documento o foglio di calcolo. Il testo rimane nel browser.

- **Tutto il testo** viene letto dall’ultimo carattere al primo, incluse le interruzioni di riga. Ad esempio, `Hello!` diventa `!olleH`.
- **Caratteri di ogni riga** scrive ogni riga al contrario senza spostarla. Utile per una colonna di stringhe brevi.
- **Ordine delle parole in ogni riga** trasforma `one two three` in `three two one`. Le parole sono gruppi di caratteri senza spazi. La punteggiatura segue la parola, mentre gli spazi, comprese tabulazioni e spazi ripetuti, mantengono il loro ordine.
- **Ordine delle righe** mette l’ultima riga per prima. Ad esempio, inverti un registro per leggere prima la voce più vecchia. Le righe vuote e i duplicati vengono mantenuti. In questa modalità un’interruzione di riga finale rimane alla fine.

## Cosa succede alle emoji e al testo da destra a sinistra?

L’inversione dei caratteri usa i confini dei grafemi Unicode del browser. Una lettera e il suo accento combinato, o un’emoji con una tonalità della pelle, si spostano di solito come un’unica unità. I campi di testo normalizzano le interruzioni di riga in LF.

L’inversione cambia l’ordine memorizzato dei caratteri. Il browser continua ad applicare le normali direzioni di lettura al testo misto arabo, ebraico, latino e numerico.

Per ordinare alfabeticamente un elenco, usa lo [strumento per ordinare righe di testo](/it/tools/text-line-sorter/). Per disporre gli elementi casualmente, prova il [randomizzatore di elenchi](/it/tools/list-randomizer/).
