## Confrontare più medie di gruppo

L’analisi della varianza (ANOVA) a una via confronta un risultato numerico tra gruppi indipendenti definiti da un fattore. Per esempio, confronta i voti di tre classi con metodi di insegnamento diversi. Incolla un gruppo per colonna, senza riga di intestazione. Ogni gruppo deve contenere almeno due valori. Le dimensioni dei gruppi possono differire. Le celle vuote vengono saltate nella rispettiva colonna.

## Leggere la tabella ANOVA

Nell’esempio i gruppi sono `1, 2, 3`, `3, 4, 5` e `5, 6, 7`. Le loro medie sono 2, 4 e 6. L’ipotesi nulla afferma che tutte le medie delle popolazioni siano uguali.

La somma dei quadrati (SS) tra gruppi è 24 e quella entro i gruppi è 6. Dividi ciascuna per i suoi gradi di libertà (df) per ottenere il quadrato medio (MS). Con tre gruppi e nove osservazioni, i gradi di libertà sono 2 e 6. Il rapporto tra i quadrati medi dà **F(2, 6) = 12** e un **valore p nella coda destra di 0,008**.

Eta quadrato (η²) è la SS tra gruppi divisa per la SS totale. Qui 24 / 30 = 0,8: l’appartenenza al gruppo rappresenta quindi l’80% della variazione osservata. Questo da solo non dimostra causalità.

## Quando è appropriato questo test?

Il test F classico presume osservazioni indipendenti, residui approssimativamente normali e varianze delle popolazioni uguali. Confronta le deviazioni standard campionarie e cerca valori anomali, soprattutto quando le dimensioni dei gruppi differiscono. Per due gruppi indipendenti con varianze diverse usa il [test t di Welch per due campioni](../two-sample-t-test-calculator/). Per misure prima e dopo sulle stesse persone usa il [test t per dati appaiati](../paired-t-test-calculator/).

Un valore p piccolo indica che almeno una media differisce. Non identifica quali gruppi differiscano. Usa una procedura di confronti multipli come il test di Tukey per esaminare le singole coppie.
