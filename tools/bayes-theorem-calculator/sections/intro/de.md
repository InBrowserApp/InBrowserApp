## Wie wahrscheinlich ist ein echter Defekt nach einer Warnung?

Angenommen, 1% der Teile sind defekt. Ein Scanner meldet 90% der defekten und 5% der einwandfreien Teile. Unter 10.000 Teilen erwartet man 90 echte Warnungen bei 100 defekten Teilen und 495 Fehlwarnungen bei 9.900 guten. Nur 90 der 585 gemeldeten Teile sind defekt, etwa 15,38%. Selbst eine kleine Falsch-positiv-Rate ist wichtig, wenn gute Teile viel häufiger sind.

## Die drei Wahrscheinlichkeiten eingeben

Verwende die Basisrate der geprüften Grundgesamtheit als A-priori-Wahrscheinlichkeit. Die Richtig-positiv-Rate heißt auch Sensitivität. Ist die Spezifität bekannt, ziehe sie von 100% ab, um die Falsch-positiv-Rate zu erhalten. Beispielsweise bedeutet 95% Spezifität 5% Fehlwarnungen unter guten Teilen.

## Satz von Bayes

Dabei bedeutet `A` einen Defekt und `B` eine Warnung. Die Wahrscheinlichkeit einer Warnung ist `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Teile die Wahrscheinlichkeit für Defekt und Warnung durch diesen Gesamtwert, um die A-posteriori-Wahrscheinlichkeit zu erhalten: `P(A|B) = P(A) × P(B|A) / P(B)`.

Ist eine Warnung unmöglich, ist die A-posteriori-Wahrscheinlichkeit nicht definiert. Erwartete Anzahlen können gebrochen sein. Für die Wahrscheinlichkeit einer bestimmten Anzahl von Warnungen bei unabhängigen Prüfungen mit gleicher Warnwahrscheinlichkeit nutze die Binomialoption im [Wahrscheinlichkeitsverteilungsrechner](../probability-distribution-calculator/).
