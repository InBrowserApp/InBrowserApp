## Wie berechne ich den Erwartungswert einer diskreten Verteilung?

Gib in jeder Zeile einen möglichen Wert und die zugehörige Wahrscheinlichkeit ein. Du kannst auch zwei Spalten aus einer Tabelle ohne Überschriften und Tausendertrennzeichen einfügen. Kennzeichne Verluste mit einem Minuszeichen. Die Wahrscheinlichkeit `1/4` kannst du auch als `0,25` oder `25%` schreiben. Bei Prozentangaben ist das Prozentzeichen nötig.

Der Erwartungswert **E(X) = Σ x · P(x)** ist der langfristige Mittelwert. Multipliziere jeden Wert mit seiner Wahrscheinlichkeit und addiere die Beiträge. Der Erwartungswert muss selbst kein mögliches Einzelergebnis sein.

## Beispiel mit einer fehlenden Wahrscheinlichkeit

Ein Marktstand macht an einem ruhigen Tag 20 Verlust, an einem gewöhnlichen Tag 10 Gewinn und an einem besonders guten Tag 60 Gewinn. Gib für die unbekannte Wahrscheinlichkeit des guten Tages ein `?` ein.

```text
-20 25%
10 1/2
60 ?
```

Die bekannten Wahrscheinlichkeiten ergeben zusammen 0,75. Es bleiben **0,25** für den guten Tag. Die drei Beiträge sind −5, 5 und 15. Der erwartete Tagesgewinn beträgt **15**, obwohl der Stand an keinem einzelnen Tag genau 15 verdient.

## Was sagen Varianz und Standardabweichung aus?

Für die Varianz quadrierst du die Abstände der Werte von E(X) und bildest den mit den Wahrscheinlichkeiten gewichteten Mittelwert. Im Beispiel gilt **Var(X) = 825**. Die Wurzel daraus ist die Standardabweichung. Sie beträgt rund **28,72** und hat dieselbe Einheit wie der Gewinn. Bei gleichem Erwartungswert kann die Streuung sehr unterschiedlich sein.

Der Rechner prüft die Summe mit exakten Brüchen, bevor er die Anzeige rundet. Gib für drei gleich wahrscheinliche Ergebnisse dreimal `1/3` ein. Dreimal `0,333` ergibt nur 0,999. Bei relativen Gewichten oder Häufigkeiten kannst du den [gewichteten Durchschnitt berechnen](../weighted-average-calculator/). Für die Normal-, Binomial- oder Poisson-Verteilung nutze den [Rechner für Wahrscheinlichkeiten](../probability-distribution-calculator/).
