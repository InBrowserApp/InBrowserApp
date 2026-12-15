## Come eseguire l’escape del testo per JSON

Digita o incolla il contenuto in **Testo semplice**. Il campo **Stringa JSON** mostra un valore completo tra virgolette doppie, pronto da incollare dopo una chiave come `"message":`. Per esempio, `Ha detto "Ciao".` diventa `"Ha detto \"Ciao\"."`. Premi **Copia stringa** per copiare esattamente quello che vedi. Il testo resta in questa scheda del browser e lo strumento non lo salva.

Una virgoletta doppia diventa `\"`, una barra rovesciata diventa `\\`, un’interruzione di riga diventa `\n` e una tabulazione diventa `\t`. Il percorso di Windows `C:\notes\plan.txt` diventa `"C:\\notes\\plan.txt"`. Raddoppiando le barre rovesciate si evita che il primo `\n` del percorso venga interpretato come un’interruzione di riga. In JSON le lettere e le emoji possono rimanere così come sono.

## Come eseguire l’unescape di una stringa JSON

Incolla nel campo **Stringa JSON** un valore preso da un log o dalla risposta di un’API. Puoi includere le virgolette doppie esterne oppure incollare solo i caratteri racchiusi tra le virgolette. Sia `"prima\nseconda"` sia `prima\nseconda` producono lo stesso testo su due righe. Con **Copia testo** copi le due righe senza le virgolette esterne.

Lo strumento decodifica un livello di escape alla volta. Per esempio, `"prima\\nseconda"` produce un’unica riga, `prima\nseconda`, con una barra rovesciata seguita dalla lettera `n`. In caso di errore, verifica se ci sono sequenze di escape incomplete, interruzioni di riga o virgolette doppie senza escape. Una sequenza di escape Unicode come `\u00E9` richiede quattro cifre esadecimali.

## Come inserire un documento JSON in un altro valore JSON

Alcune API richiedono una stringa che contenga un intero documento JSON. Incolla `{"id":42}` in **Testo semplice** per ottenere `"{\"id\":42}"`. Lo strumento tratta il documento come testo e conserva gli spazi, le interruzioni di riga e il modo in cui sono scritti i numeri. Non verifica la validità del documento interno e non ne modifica la formattazione.

Usa il [Formattatore JSON](/it/tools/json-formatter/) per verificare e indentare un intero oggetto o array. Per rappresentare le lettere con i rispettivi punti di codice Unicode, come `U+00E9`, usa [Escape / Unescape Unicode](/it/tools/unicode-escape-unescape/).
