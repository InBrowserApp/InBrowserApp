## Come esportare i commenti PDF

Apri un PDF per vedere note e risposte scritte nell’ordine delle pagine. Cerca un autore, una frase o un tipo di annotazione PDF come `Highlight`. Copia l’elenco corrispondente come testo o scarica un CSV per seguire le revisioni in un foglio di calcolo. Entrambe le azioni includono tutte le corrispondenze, anche prima di selezionare **Mostra altro**.

Per esempio, se più revisori hanno lasciato note su un contratto, cerca un nome per raccogliere i suoi commenti. Pagina 1 è la prima pagina del file, anche se il numero stampato è diverso. I nomi degli autori provengono dal PDF e possono essere vuoti.

## Quali annotazioni sono incluse?

Lo strumento legge il testo semplice salvato in note adesive, caselle di testo e commenti associati a evidenziazioni, sottolineature, disegni e altri segni di revisione. Ogni risposta scritta appare separatamente. La colonna del tipo usa nomi PDF come `Text` per una nota adesiva e `FreeText` per una casella di testo. Copie a comparsa, link e valori dei moduli vengono ignorati.

Un’evidenziazione senza nota non contiene le parole che copre. Per copiare il testo sottostante usa l’[estrattore di testo PDF](/it/tools/pdf-text-extractor/). Le annotazioni appiattite nella pagina e i commenti salvati solo in un servizio di revisione online non possono essere recuperati qui.

## Prima di condividere l’elenco

Il file viene elaborato localmente. Controlla le note esportate per dati privati, inclusi commenti che il visualizzatore potrebbe nascondere. Le celle CSV interpretabili come formule sono precedute da un apostrofo. Per aggiungere note al documento originale usa [Annota PDF](/it/tools/annotate-pdf/).
