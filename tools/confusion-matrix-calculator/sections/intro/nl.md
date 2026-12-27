## Een confusiematrix lezen

Kies de gezochte klasse als positief, bijvoorbeeld spam. Gewone mail is negatief. Rijen tonen de werkelijke klasse en kolommen de voorspelling. Vul **aantallen** voor één drempel in, met 0 voor uitkomsten die niet voorkwamen.

Van 200 berichten liet het filter 90 gewone berichten terecht door (TN) en herkende het 80 spamberichten (TP). Het blokkeerde 10 gewone berichten onterecht (FP) en miste 20 spamberichten (FN).

Staan voorspellingen in rijen, transponeer de tabel dan. Met negatief eerst staat bovenaan `TN, FP` en onderaan `FN, TP`. Controleer de klassevolgorde bij het kopiëren uit scikit-learn.

## Precisie, recall en F1-score

- **Precisie** meet hoeveel gemarkeerde berichten spam waren. `TP / (TP + FP)` geeft 80 van 90, dus **88,89%**.
- **Recall** (sensitiviteit) meet hoeveel spam is herkend. `TP / (TP + FN)` geeft 80 van 100, dus **80%**.
- **F1** is het harmonisch gemiddelde van precisie en recall als beide positief zijn. De formule `2 × TP / (2 × TP + FP + FN)` geeft **84,21%**.

Let op precisie als het blokkeren van belangrijke mail veel kost, en op recall als gemiste spam zwaarder weegt. Gebruik voor iedere drempel een aparte matrix.

## Wanneer nauwkeurigheid misleidt

Nauwkeurigheid is het aandeel juiste voorspellingen `(TP + TN) / total`. Bij 1% spam haalt een filter dat alles doorlaat 99% nauwkeurigheid zonder spam te herkennen.

Specificiteit is `TN / (TN + FP)` en het aandeel foutpositieven onder de werkelijke negatieven is `FP / (TN + FP)`. Gebalanceerde nauwkeurigheid middelt specificiteit en recall met gelijk gewicht voor beide klassen. Bekijk de invloed van de basiskans op de precisie met de [Bayes-calculator](../bayes-theorem-calculator/).

Een streepje betekent dat de noemer nul is. Zonder positieve voorspellingen is de precisie ongedefinieerd. Als er wel positieve gevallen zijn, zijn recall en F1 dan nul. Gebalanceerde nauwkeurigheid vereist minstens één werkelijk geval per klasse.
