## Standardabweichung und Perzentile berechnen

Füge eine Liste von Beobachtungen in **Datensatz** ein. Wenn du eine Tabellenspalte kopierst, verwende einen Wert pro Zeile, damit die Tausendertrennzeichen erhalten bleiben. Enthalten die Zahlen keine Tausendertrennzeichen, trenne die Werte mit Leerzeichen oder Semikolons. Behalte bei negativen Werten das Minuszeichen bei. Wähle **Stichprobe** oder **Grundgesamtheit** und gib ein Perzentil zwischen 0 und 100 ein.

Gib zum Beispiel die fünf Werte `2`, `4`, `6`, `8` und `10` ein. Der Mittelwert und der Median betragen beide `6`. Die Stichprobenvarianz beträgt `10` und die Stichprobenstandardabweichung etwa `3,1623`. Wählst du **Grundgesamtheit**, beträgt die Varianz `8` und die Standardabweichung etwa `2,8284`. Das 90. Perzentil ist in beiden Fällen `9,2`.

## Standardabweichung für Stichprobe und Grundgesamtheit

Die Standardabweichung misst die Streuung um den Mittelwert in derselben Einheit wie die Ausgangsdaten. Die Varianz ist das Quadrat der Standardabweichung. Für die Varianz der Grundgesamtheit teilst du die Summe der quadrierten Abweichungen vom Mittelwert durch die Anzahl der Werte, `n`. Um die Varianz der Grundgesamtheit aus einer Stichprobe zu schätzen, teilst du durch `n − 1`. Die Standardabweichung ist die Quadratwurzel der Varianz. Bei einer Grundgesamtheit mit nur einer Beobachtung ist sie null. Bei einer Stichprobe sind mindestens zwei Beobachtungen erforderlich.

## So wird das Perzentil berechnet

Der Rechner sortiert die Werte und ermittelt die Position `(n − 1) × p/100`, beginnend bei null. Dabei ist `p` das gewünschte Perzentil. Liegt die Position zwischen zwei Werten, interpoliert der Rechner linear. Im Beispiel liegt das 90. Perzentil an Position `3,6`, also bei 60 % des Abstands von `8` zu `10`. Das ergibt `9,2`. Minimum, Median und Maximum entsprechen dem 0., 50. und 100. Perzentil. Andere Berechnungsverfahren können besonders bei kleinen Datensätzen zu einem anderen Ergebnis führen.
