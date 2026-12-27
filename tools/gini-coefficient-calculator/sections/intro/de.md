## Wie berechne ich den Gini-Koeffizienten aus einer Liste?

Gib jede nichtnegative Beobachtung einmal ein, auch Nullen. Sind gleiche Werte in deiner Tabelle bereits zusammengefasst, wähle „Werte und Häufigkeiten“. Die Zeile `10;2` steht für zwei Beobachtungen mit dem Wert 10. Die Häufigkeit 0 fügt keine Beobachtung hinzu. In die erste Spalte gehört der Einzelwert, nicht die Gruppensumme.

Die fünf Werte 0, 10, 10, 20 und 60 ergeben zusammen 100. Auf der Skala von 0 bis 1 beträgt der **Gini-Koeffizient 0,52**. Der Gini-Index auf der Skala von 0 bis 100 beträgt 52. Multiplizierst du alle Werte mit demselben positiven Faktor, bleiben beide Ergebnisse gleich.

## Wie lese ich die Lorenzkurve und die Anteile der Dezilgruppen?

Die waagerechte Achse zeigt den kumulierten Anteil der aufsteigend sortierten Beobachtungen, die senkrechte ihren Anteil an der Gesamtsumme. Im Beispiel entfallen auf die unteren 40 % der Beobachtungen 10 % der Summe und auf die oberen 20 % der Beobachtungen 60 % der Summe. Je weiter die Kurve unter der Diagonalen liegt, desto stärker ist die Konzentration.

Jede Dezilgruppe umfasst ein Zehntel der Beobachtungen. Bei fünf Beobachtungen liegt die Mitte innerhalb der dritten. Die untere Hälfte erreicht deshalb **15 %** der Summe, einschließlich der Hälfte des dritten Werts. Die CSV-Datei beginnt am Ursprung und enthält die Kurvenkoordinaten für jeden unterschiedlichen Wert.

## Warum bleibt der Gini-Koeffizient unter 1, wenn eine Person alles besitzt?

Der Rechner verwendet die Formel für die Grundgesamtheit. Er zieht die doppelte Fläche unter der Lorenzkurve von 1 ab. Bei n gleich gewichteten Beobachtungen ist das Maximum `(n − 1) / n`. Vier Nullen und ein positiver Wert ergeben bei fünf Beobachtungen 0,8. Eine Korrektur für kleine Stichproben erfolgt nicht.

Gleiche positive Werte ergeben 0. Bei lauter Nullen sind die Anteile nicht definiert. Negative Werte sind ausgeschlossen. Eine Konstante zu allen Werten zu addieren, um negative Werte zu vermeiden, verändert das Ergebnis. Vergleiche Einkommen nur bei gleichem Zeitraum, gleicher Grundgesamtheit und gleicher Einkommensdefinition.
