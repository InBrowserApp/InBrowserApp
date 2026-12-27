## Importare domande da un foglio di calcolo in Moodle

Il [formato Aiken](https://docs.moodle.org/en/Aiken_format) serve per domande a risposta multipla con una sola risposta corretta. Incolla le celle di Excel o Google Sheets, intestazione inclusa, oppure apri un file CSV o TSV UTF-8. Domande e risposte rimangono in questo browser.

1. Usa esattamente l’intestazione `Question,A,B,C,Answer`. Mantieni in inglese la prima e l’ultima etichetta. Usa da 2 a 26 colonne di risposte consecutive a partire da `A`.
2. Inserisci una domanda per riga e la lettera corretta in `Answer`. Lascia vuote le risposte inutilizzate a destra, prima della soluzione.
3. Controlla l’anteprima e scarica il TXT. Nel deposito delle domande di Moodle scegli **Importa**, seleziona **Formato Aiken**, carica il file e controlla le risposte prima del quiz.

## Come una riga diventa una domanda

Con l’intestazione precedente, `Quanto fa 6 × 7?,42,36,,A` lascia C vuota. Moodle associa la lettera all’ordine nel file anche se le risposte vengono mescolate in seguito.

```text
Quanto fa 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Correggere gli errori comuni di importazione

- Separa le colonne con virgole, tabulazioni o punti e virgola. Nei file CSV racchiudi tra virgolette doppie una domanda che contiene una virgola. Controlla le colonne spostate con l’[editor CSV](/it/tools/csv-editor/).
- Mantieni domande e risposte su una sola riga ciascuna. Moodle interpreta una riga che inizia con `A)` o `B.` come risposta e `ANSWER:` come soluzione. Riformula le domande che iniziano così.
- I numeri dei record contano l’intestazione come 1 e saltano le righe vuote. Correggi il record indicato per abilitare l’esportazione. Usa GIFT o Moodle XML per più risposte corrette o feedback.

Per appunti a due colonne usa il [creatore di flashcard](/it/tools/flashcard-maker/) per esercitarti nel browser.
