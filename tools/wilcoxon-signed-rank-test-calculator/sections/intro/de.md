## Wann der Wilcoxon-Vorzeichen-Rang-Test geeignet ist

Vergleichen Sie zwei Messungen an denselben Personen oder Objekten, etwa Ergebnisse vor und nach einem Training. Fügen Sie zwei Spalten ohne Überschriften ein und halten Sie jedes Paar in einer Zeile. Das Sortieren nur einer Spalte zerstört die Zuordnung. Für getrennte Gruppen verwenden Sie den [Mann-Whitney-U-Test](../mann-whitney-u-test-calculator/), auch Wilcoxon-Rangsummentest genannt.

Der Test berücksichtigt Vorzeichen und relative Größe der Änderungen. Er setzt unabhängige Paare und eine symmetrische Verteilung der Differenzen voraus. Unter der Nullhypothese liegt deren Zentrum bei null. Um die **mittlere Änderung** und ihr Konfidenzintervall zu schätzen, eignet sich der [gepaarte t-Test](../paired-t-test-calculator/).

## So lesen Sie die Rangsummen

Im Beispiel ergeben sich durch Subtraktion des ersten vom zweiten Wert die Differenzen 4, 2, −1, 5, 3, 1, 2 und 0. Lassen Sie die Null weg und ordnen Sie die sieben absoluten Differenzen aufsteigend nach Rang. Die beiden Änderungen mit Betrag 1 teilen sich die Ränge 1 und 2 und erhalten jeweils Rang 1,5.

Die negative Änderung trägt 1,5 zu W− bei. Die Ränge der positiven Änderungen ergeben zusammen W+ = 26,5. Die kleinere Summe ist W = 1,5 und der exakte zweiseitige p-Wert beträgt 0,046875. Beim Vertauschen der Spalten tauschen W+ und W− ihre Werte; W und der p-Wert bleiben gleich.

## Warum p-Werte zwischen Rechnern abweichen können

Bei bis zu 50 Differenzen ungleich null zählt dieser Rechner alle unter der Nullhypothese gleich wahrscheinlichen Vorzeichenbelegungen und behält gebundene Ränge bei. Im Beispiel ergeben 6 von 128 Belegungen eine kleinere Rangsumme von höchstens 1,5. Bei sehr wenigen Paaren können selbst Änderungen in derselben Richtung einen großen p-Wert ergeben.

Für größere Stichproben verwendet der Rechner eine Normalapproximation mit einer für Bindungen angepassten Varianz und einer Stetigkeitskorrektur von 0,5 zum Mittelwert hin. Andere Programme behalten Nullen bei der Rangvergabe oder lassen die Korrektur weg. Ein kleiner p-Wert spricht gegen die Nullhypothese. Er misst weder die Größe noch die praktische Bedeutung der Änderung.
