## Zwischen zwei Punkten interpolieren

Gib zwei Zahlenpaare ein oder füge zwei Tabellenspalten ohne Überschriften ein. X steht zuerst, Y danach. Gib den gesuchten X-Wert ein. Der Rechner sortiert die Punkte für die Berechnung nach X und verwendet die beiden Nachbarn um den Zielwert.

Beispielsweise misst ein Sensor nach 10 Sekunden 24 und nach 20 Sekunden 42. Nach 15 Sekunden, genau dazwischen, beträgt die Schätzung 33. Jedes Intervall kann eine andere Steigung haben.

## Formel für lineare Interpolation

`y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)`

Der Bruch `(x − x₁) / (x₂ − x₁)` gibt die Position im Intervall an. Multipliziere ihn mit der Änderung von Y und addiere den Anfangswert von Y. Jeder X-Wert muss eindeutig sein. Stimmt X mit einer Zeile überein, gibt der Rechner deren Y direkt zurück.

## Wann extrapolieren?

Außerhalb der Tabelle verlängert der Rechner den ersten oder letzten Abschnitt. Betrachte das Ergebnis als Schätzung. Ein Sensor kann seine Grenze erreichen oder ein Trend außerhalb des Messbereichs ändern.

Für die Änderungsrate zwischen zwei Punkten nutze den [Steigungsrechner](/de/tools/slope-calculator/). Für eine einzelne Trendgerade durch verrauschte Messwerte nutze [lineare Regression](/de/tools/linear-regression-calculator/).
