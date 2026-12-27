## Stichprobenmittelwert mit einem Zielwert vergleichen

Ein t-Test für eine Stichprobe prüft, ob sich der Mittelwert einer Grundgesamtheit von einem vorgegebenen Wert unterscheidet, wenn deren Standardabweichung unbekannt ist. Fügen Sie die Beobachtungen ein oder geben Sie Stichprobengröße, Mittelwert und Stichprobenstandardabweichung ein. Verwenden Sie die Standardabweichung, bei der die Varianz mit `n − 1` im Nenner berechnet wurde. Alle Berechnungen erfolgen im Browser.

Ein Lieferteam prüft ein Ziel von 30 Minuten. Acht Lieferzeiten in Minuten sind `29 30 31 32 32 33 34 35`. Ihr Mittelwert ist 32 und ihre Stichprobenstandardabweichung 2. Die Differenz beträgt **2 Minuten**. Bei 7 Freiheitsgraden beträgt die t-Statistik etwa 2,828 und der zweiseitige p-Wert etwa 0,0255. Das zweiseitige 95%-Konfidenzintervall für den Mittelwert der Grundgesamtheit reicht ungefähr von 30,33 bis 33,67 Minuten.

## Einseitig oder zweiseitig?

Wählen Sie die Alternative, bevor Sie die Daten betrachten. Verwenden Sie den zweiseitigen Test, wenn eine Abweichung in beide Richtungen relevant ist. Lautet die ursprüngliche Frage, ob der Mittelwert 30 Minuten überschreitet, beträgt der obere einseitige p-Wert etwa 0,0127. Bei der Frage nach einem Mittelwert unter 30 beträgt er etwa 0,9873. Die Wahl der Alternative ändert den p-Wert. Das angezeigte Intervall ist immer zweiseitig.

Der Standardfehler beträgt `s / √n`. Teilen Sie den Stichprobenmittelwert minus Zielwert durch diesen Standardfehler, um t zu erhalten. Unter der Nullhypothese und den Testannahmen beschreibt der p-Wert, wie häufig eine mindestens so extreme Statistik in der gewählten Richtung auftritt. Ein großer p-Wert belegt keine Gleichheit.

## Wann ein anderer Test sinnvoll ist

Die Beobachtungen sollten unabhängig sein. Prüfen Sie bei kleinen Stichproben auf starke Schiefe und Ausreißer und verwenden Sie den Test nur bei annähernd normalverteilter Grundgesamtheit. Für zwei unabhängige Gruppen verwenden Sie [Welchs t-Test](../two-sample-t-test-calculator/). Für zwei Messungen an denselben Einheiten verwenden Sie den [gepaarten t-Test](../paired-t-test-calculator/). Um einen Mittelwert ohne Prüfung eines Zielwerts zu schätzen, verwenden Sie den [Konfidenzintervall-Rechner](../confidence-interval-calculator/).
