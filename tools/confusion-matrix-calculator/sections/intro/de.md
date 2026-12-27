## Eine Konfusionsmatrix lesen

Positiv ist die gesuchte Klasse, etwa Spam. Normale E-Mails sind negativ. Zeilen zeigen die tatsächliche Klasse, Spalten die Vorhersage. Trage **Fallzahlen** für einen Schwellenwert ein, bei fehlenden Fällen 0.

Von 200 Nachrichten ließ der Filter 90 normale durch (TN) und erkannte 80 Spam-Mails (TP). Er blockierte 10 normale irrtümlich (FP) und übersah 20 Spam-Mails (FN).

Stehen Vorhersagen in Zeilen, transponiere die Matrix. Bei negativer Klasse zuerst steht oben `TN, FP` und unten `FN, TP`. Prüfe vor dem Kopieren aus scikit-learn die Klassenreihenfolge.

## Präzision, Recall und F1-Score

- **Präzision** misst den Spamanteil unter den markierten Nachrichten. `TP / (TP + FP)` ergibt 80 von 90, also **88,89 %**.
- **Recall** (Sensitivität) misst den erkannten Anteil aller Spam-Mails. `TP / (TP + FN)` ergibt 80 von 100, also **80 %**.
- **F1** ist bei positiven Werten das harmonische Mittel aus Präzision und Recall. Aus den Fallzahlen ergibt `2 × TP / (2 × TP + FP + FN)` den Wert **84,21 %**.

Bei teuren Fehlalarmen zählt Präzision, bei übersehenem Spam der Recall. Vergleiche Schwellenwerte mit jeweils einer eigenen Matrix.

## Wann die Genauigkeit täuscht

Die Genauigkeit ist der Anteil richtiger Zuordnungen `(TP + TN) / total`. Bei 1 % Spam erreicht ein Filter, der alles durchlässt, 99 % Genauigkeit und erkennt keinen Spam.

Die Spezifität ist `TN / (TN + FP)`, die Falsch-positiv-Rate `FP / (TN + FP)`. Die balancierte Genauigkeit mittelt Spezifität und Recall und gewichtet beide Klassen gleich. Der [Bayes-Rechner](../bayes-theorem-calculator/) zeigt den Einfluss der Grundrate auf die Präzision.

Ein Strich bedeutet Nenner null. Ohne positive Vorhersagen ist die Präzision undefiniert. Gibt es tatsächlich positive Fälle, sind dann Recall und F1 null. Die balancierte Genauigkeit braucht mindestens einen tatsächlichen Fall jeder Klasse.
