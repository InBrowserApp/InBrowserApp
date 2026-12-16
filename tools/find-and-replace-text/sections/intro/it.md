## Come sostituire tutte le occorrenze

Incolla il testo originale e inserisci una parola, una frase o più righe in **Trova**. Scrivi il nuovo testo in **Sostituisci con**. Il numero di corrispondenze e il risultato si aggiornano mentre digiti. Controlla l’anteprima e copia il risultato. Il testo originale rimane invariato mentre provi sostituzioni diverse.

- **Aggiorna link.** Cerca `old.example` e sostituiscilo con `new.example` per cambiare il dominio in un elenco di URL senza modificare i percorsi. Il punto corrisponde solo a un punto.
- **Rimuovi un’etichetta ripetuta.** Cerca `TODO: ` incluso lo spazio e lascia vuota la sostituzione. Includi anche l’interruzione di riga se vuoi rimuovere un’intera riga e il suo separatore.
- **Inserisci un prezzo.** Sostituisci `[price]` con `$10`. Le parentesi quadre e i simboli del dollaro sono caratteri ordinari. Per inserire un’interruzione di riga, premi Invio nel campo.

## Quali corrispondenze vengono modificate?

**Distingui maiuscole e minuscole** è attivo per impostazione predefinita. Disattivalo per sostituire sia `Blue` sia `blue`. Le corrispondenze possono trovarsi all’interno di parole più lunghe, quindi cercare `blue` trova anche l’inizio di `blueberry`. La ricerca procede da sinistra a destra senza sovrapposizioni. Sostituire `aa` con `X` in `aaa` dà `Xa`. Lo strumento non cerca mai di nuovo nel testo inserito.

Per parole intere, schemi o gruppi di cattura, usa il [tester e sostituzione di espressioni regolari](/it/tools/regex-tester-replacer/). Per esaminare le modifiche affiancate, confronta originale e risultato in [Confronto testi](/it/tools/text-diff/).
