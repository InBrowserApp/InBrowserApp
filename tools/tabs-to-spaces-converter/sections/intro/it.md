## Come convertire le tabulazioni in spazi

Incolla il codice e imposta la stessa larghezza di tabulazione dell’editor. **Solo rientri** modifica soltanto spazi e tabulazioni prima del primo carattere diverso di ogni riga. Conserva le tabulazioni dentro commenti, testo e dati. Disattivala per elaborare anche quelle tra le colonne di un rapporto in testo semplice.

Con un carattere a larghezza fissa i testi possono sembrare identici. Controlla il conteggio sotto il risultato. Copia il testo o scarica un file UTF-8. Il browser uniforma i fine riga a LF.

## Perché una tabulazione può occupare meno di quattro spazi

Con larghezza 4 e contando da zero, le posizioni di tabulazione sono alle colonne 4, 8, 12 e così via. Ogni tabulazione avanza alla posizione successiva. `→` indica una tabulazione e `·` uno spazio.

- `→item` diventa `····item`.
- Anche `··→item` diventa `····item` perché due colonne sono già occupate.
- Senza il limite ai rientri, `name→42` diventa `name····42`. La tabulazione passa dalla colonna 4 alla 8.

## Riconvertire gli spazi in tabulazioni

Scegli **Da spazi a tabulazioni** per accorciare sequenze di spazi ordinari. Con larghezza 4, sei spazi iniziali diventano una tabulazione e due spazi. Gli spazi singoli tra parole rimangono intatti. Espandendo di nuovo si recuperano le posizioni, anche se può variare la combinazione di caratteri.

Ogni punto di codice Unicode conta come una colonna. Un terminale può visualizzare diversamente caratteri larghi, emoji e segni combinanti. L’input è testo semplice. Prima di salvare verifica le stringhe letterali, i file separati da tabulazioni e le ricette dei Makefile, dove le tabulazioni possono avere un significato.

[Individua i caratteri invisibili](../unicode-invisible-character-checker/) o [rimuovi gli spazi in eccesso](../remove-extra-spaces/) nel testo.
