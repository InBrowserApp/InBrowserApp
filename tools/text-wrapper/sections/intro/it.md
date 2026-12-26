## Inserire interruzioni di riga in base al numero di caratteri

Incolla il testo semplice e scegli quanti caratteri inserire per riga. Le **interruzioni di riga effettive** restano quando copi il testo o scarichi il file UTF-8. Sugli schermi stretti l’anteprima scorre in orizzontale, così ogni riga visibile corrisponde a una riga del risultato.

Prova 72 caratteri per il corpo di un messaggio di commit Git, 78 per un’email in testo semplice o 80 per un README. Sono valori indicativi. Si contano i caratteri visibili (gruppi di grafemi). Una lettera accentata o un’emoji di famiglia può contare come un carattere anche se contiene più punti di codice. Un carattere largo può occupare due colonne nel terminale.

## Come vengono divise le righe

Con un limite di 9 caratteri, `one two three` diventa `one two` sulla prima riga e `three` sulla seconda. Si va a capo preferibilmente in corrispondenza di spazi o tabulazioni. Questi vengono rimossi alle estremità della riga e le sequenze si riducono a un solo spazio. Ciò può alterare i rientri del codice sorgente e le tabelle allineate.

Le interruzioni esistenti vengono mantenute per impostazione predefinita. Per un paragrafo copiato da un PDF, attiva l’unione delle righe. Ogni singola interruzione diventa uno spazio e le righe vuote tra i paragrafi restano intatte.

Per mantenere un URL o un identificatore lungo su una riga a sé, disattiva la divisione delle parole. La riga può superare il limite. Per eliminare le interruzioni senza aggiungerne altre, usa [Rimuovi le interruzioni di riga](../remove-line-breaks/). Per inviare un messaggio in più parti, usa il [divisore di testo](../text-splitter/).
