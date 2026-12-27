## Relatives Risiko aus einer 2×2-Tabelle berechnen

Vergleichen Sie zwei unabhängige Gruppen, die über denselben Zeitraum beobachtet wurden. Geben Sie in der ersten Spalte die Zahl der Ereignisse und in der zweiten die Zahl ohne Ereignis ein. Zählen Sie jede Beobachtung einmal. Gruppe B ist die Referenz. Sie können einen zweizeiligen Tabellenbereich ohne Beschriftungen oder Summen einfügen. Die Berechnungen bleiben im Browser.

Angenommen, 20 von 100 Bestellungen aus Lager A kamen verspätet an, gegenüber 10 von 100 aus Lager B. Laden Sie das Beispiel oder fügen Sie diese Zahlen ein.

```text
20 80
10 90
```

Das Risiko einer verspäteten Lieferung beträgt 20 % in A und 10 % in B. Das relative Risiko ist 2: Eine Verspätung war in A doppelt so wahrscheinlich. Die absolute Differenz beträgt 10 Prozentpunkte. Vertauschte Zeilen ergeben ein Risikoverhältnis von 0,5 und eine Differenz von −10 Prozentpunkten.

## Risikoverhältnis und Odds Ratio

Das Risiko ist die Zahl der Ereignisse geteilt durch die Gruppengröße. Die Odds sind die Zahl der Ereignisse geteilt durch die Zahl ohne Ereignis. Im Beispiel beträgt die Odds Ratio `(20/80)/(10/90) = 2.25`. Die Odds sind um 125 % höher, das Risiko um 100 %. Bei häufigen Ereignissen können sich die Verhältnisse erheblich unterscheiden.

Wurden Beobachtungen nach dem Ergebnis ausgewählt, wie in einer Fall-Kontroll-Studie, können die Zeilenanteile die Risiken in der Bevölkerung im Allgemeinen nicht schätzen. Verwenden Sie dafür die Odds Ratio. Bei gepaarten Beobachtungen derselben Personen kommt der [McNemar-Test](../mcnemar-test-calculator/) infrage.

## Die 95%-Konfidenzintervalle lesen

Der Rechner verwendet die logarithmische Methode nach Katz für das relative Risiko und die logarithmische Methode nach Woolf für die Odds Ratio der Stichprobe. Jedes Intervall wird auf der logarithmischen Skala berechnet und zurücktransformiert. Im Beispiel reichen die näherungsweisen Intervalle von 0,987 bis 4,05 für RR und von 0,994 bis 5,09 für OR. Beide enthalten 1; die Daten sind also trotz der Punktschätzungen mit keinem Unterschied vereinbar.

Eine Nullzelle unterdrückt beide Intervalle. Der Rechner behält die ursprünglichen Zahlen bei und addiert nicht 0,5. Für kleine unabhängige Stichproben bietet [Fishers exakter Test](../fishers-exact-test-calculator/) einen exakten Zusammenhangstest. Zur Schätzung einer einzelnen Ereignisrate verwenden Sie den [Konfidenzintervall-Rechner](../confidence-interval-calculator/).
