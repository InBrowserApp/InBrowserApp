## Disegnare l’albero di dipendenze di una frase

Parti dall’esempio oppure inserisci una frase separando con spazi i token, compresi i segni di punteggiatura. Seleziona **Usa i token** per iniziare l’annotazione. Ogni riga rappresenta un token. Una freccia va dalla testa all’elemento dipendente e porta l’etichetta della relazione. L’albero si aggiorna mentre modifichi le righe.

## Scegliere una testa e una relazione di dipendenza

Nell’esempio `She reads books .`, `reads` è la radice. Imposta `reads` come testa di `She` e inserisci `nsubj` per la relazione di soggetto. Imposta `reads` come testa di `books` e inserisci `obj` per la relazione di oggetto. Usa `punct` per la punteggiatura. Un albero di base completo ha una sola radice, che si raggiunge da ogni altro token risalendo la catena delle teste.

## Riutilizzare un albero di dipendenze in CoNLL-U o SVG

Usa **Importa CoNLL-U** per incollare una frase annotata. L’editor aggiorna le colonne `HEAD` e `DEPREL` delle righe corrispondenti alle parole e conserva gli altri campi e i commenti nel file scaricato. Seleziona **Scarica CoNLL-U** per riutilizzare l’annotazione completa oppure **Scarica SVG** per aggiungere il diagramma a una scheda, una diapositiva o un documento. La [guida al formato di Universal Dependencies](https://universaldependencies.org/format.html) descrive le dieci colonne e il loro significato.
