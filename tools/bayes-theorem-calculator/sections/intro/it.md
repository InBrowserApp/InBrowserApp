## Quanto è probabile un difetto reale dopo un allarme?

Supponiamo che l’1% dei pezzi sia difettoso. Uno scanner segnala il 90% dei pezzi difettosi e il 5% di quelli buoni. Su 10.000 pezzi si prevedono 90 allarmi corretti tra i 100 difettosi e 495 falsi allarmi tra i 9.900 buoni. Solo 90 dei 585 pezzi segnalati sono difettosi, circa il 15,38%. Anche un piccolo tasso di falsi positivi conta quando i pezzi buoni sono molto più numerosi.

## Inserisci le tre probabilità

Usa la frequenza di base nella popolazione esaminata come probabilità a priori. Il tasso di veri positivi è detto anche sensibilità. Se conosci la specificità, sottraila dal 100% per ottenere il tasso di falsi positivi. Per esempio, una specificità del 95% significa il 5% di falsi positivi tra i pezzi buoni.

## Teorema di Bayes

Sia `A` un difetto e `B` un allarme. La probabilità di un allarme è `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Dividi la probabilità congiunta di difetto e allarme per questo totale per ottenere la probabilità a posteriori, `P(A|B) = P(A) × P(B|A) / P(B)`.

Se un allarme è impossibile, la probabilità a posteriori non è definita. I conteggi attesi possono essere frazionari. Per stimare la probabilità di un dato numero di allarmi in controlli indipendenti con la stessa probabilità di allarme, usa l’opzione binomiale nel [calcolatore di distribuzioni di probabilità](../probability-distribution-calculator/).
