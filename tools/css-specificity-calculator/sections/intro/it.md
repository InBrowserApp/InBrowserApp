## Calcola e confronta la specificità dei selettori CSS

Incolla un selettore o una lista separata da virgole e confronta i pesi affiancati. Prova `#app .link, nav a:hover`. Quando confronti più selettori, viene evidenziato quello con il peso maggiore. Se più selettori condividono il peso massimo, vengono evidenziati tutti.

## Leggi i tre conteggi della specificità

Il primo numero conta i selettori di ID, il secondo conta classi, attributi e pseudoclassi e il terzo conta i selettori di tipo e gli pseudoelementi. Confronta i numeri da sinistra a destra. Ad esempio, `(1, 0, 0)` prevale su `(0, 10, 0)` perché il primo numero è maggiore. Il selettore universale `*` e i combinatori valgono zero.

## Considera le pseudoclassi funzionali

`:where()` vale zero, compresi tutti i suoi argomenti. `:is()`, `:not()` e `:has()` usano la specificità più alta tra i selettori nella lista degli argomenti. `:nth-child()` e `:nth-last-child()` contano la pseudoclasse stessa e aggiungono la specificità più alta della lista `of`, se presente. Per un selettore annidato come `& .link`, sostituisci `&` con la lista dei selettori genitori all’interno di `:is()`. Ad esempio, usa `:is(#app, .panel) .link` per una regola annidata sotto `#app, .panel`.

## Considera la specificità nella cascata

La specificità confronta i selettori che corrispondono allo stesso elemento quando le dichiarazioni hanno la stessa origine, la stessa importanza e lo stesso livello della cascata. La vicinanza all’ambito e l’ordine nel codice sorgente possono risolvere i casi di parità. Usa gli strumenti per sviluppatori del browser per vedere l’intera cascata di un elemento, compresi gli stili in linea.
