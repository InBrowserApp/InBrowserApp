## Come esportare le revisioni da Word a Excel

Scegli un file Word (`.docx`) che contenga ancora le revisioni. Cerca il nome di un revisore, una frase o un tipo di modifica. **Copia elenco** copia i risultati come testo semplice. **Scarica CSV** salva tutte le corrispondenze, comprese le righe che non hai ancora visualizzato. Apri il CSV in Excel per ordinare i risultati per autore o data. Il documento rimane inalterato sul dispositivo.

Se in un contratto un revisore sostituisce **30 giorni** con **45 giorni**, Word può registrare separatamente l’eliminazione di «30 giorni» e l’inserimento di «45 giorni». Cerca **giorni** per visualizzare entrambe le voci. Anche lo spostamento di un testo può generare due voci, una per la posizione di origine e una per la destinazione.

## Come leggere l’elenco delle revisioni

Ogni riga rappresenta un frammento di testo contrassegnato come revisione. Word può suddividere un’unica modifica in più frammenti. L’autore e la data vengono riportati come sono stati salvati e possono mancare. La parte del documento indica il nome del file interno, ad esempio `word/document.xml`. In ogni parte i paragrafi si contano a partire da uno, compresi quelli vuoti e quelli nelle celle delle tabelle. Il conteggio è indipendente dalla numerazione delle pagine e degli elenchi.

Lo strumento legge il corpo del documento, le intestazioni, i piè di pagina, le note a piè di pagina e le note di chiusura. Non include la formattazione, le modifiche strutturali come la rimozione di una riga di tabella o i commenti. Un elenco vuoto non garantisce che il file sia privo di revisioni. Per leggere le osservazioni dei revisori, [estrai i commenti di Word](/it/tools/word-comment-extractor/).

## Posso recuperare le modifiche accettate?

Quando accetti o rifiuti una modifica e salvi il documento, Word in genere elimina la relativa traccia. Se hai entrambe le versioni, puoi [confrontare i documenti Word](/it/tools/compare-word-documents/) per vedere come è cambiato il testo. Per preparare una copia da condividere, consulta le opzioni di [pulizia dei documenti Word](/it/tools/word-document-cleaner/).

I campi CSV che un foglio di calcolo potrebbe interpretare come formule possono essere preceduti da un apostrofo di protezione. Controlla il file prima di condividerlo perché può contenere testo eliminato e nomi dei revisori.
