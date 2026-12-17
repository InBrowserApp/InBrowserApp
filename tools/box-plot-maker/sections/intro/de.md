## Einen Boxplot aus einer Zahlenreihe erstellen

Füge eine Spalte aus einer Tabelle ein oder trenne die Zahlen durch Leerzeichen, Semikolons oder Zeilenumbrüche. Verwende auf der deutschen Seite ein Dezimalkomma und keine Tausendertrennzeichen. Der Boxplot passt sich jeder Änderung an. Als SVG bleibt er beim Vergrößern scharf. Für einen Bericht kannst du die Kennzahlen kopieren.

Probiere es mit `1 2 3 4 5 6 7 8 20`. Das Minimum ist 1, das erste Quartil 3, der Median 5, das dritte Quartil 7 und das Maximum 20. Zusammen ergeben sie die Fünf-Punkte-Zusammenfassung.

## Box, Antennen und Ausreißer ablesen

Die Box reicht vom ersten bis zum dritten Quartil und umfasst die mittleren 50 % der sortierten Daten. Ihre Breite entspricht dem Interquartilsabstand `IQR = Q3 − Q1`. Der Median teilt die geordneten Werte in zwei Hälften. Stimmen Q1 und Q3 überein, wird die Box zu einem Strich.

Die Antennen (Whisker) enden beim kleinsten und größten beobachteten Wert innerhalb der Grenzen `Q1 − 1.5 × IQR` und `Q3 + 1.5 × IQR`. Werte auf den Grenzen zählen mit. Im Beispiel beträgt der IQR 4. Mit dem Faktor 1,5 ergeben sich die Grenzen −3 und 13. Die Antennen enden bei 1 und 8. Der Wert 20 ist ein Ausreißer und zugleich das Maximum.

Gleiche Ausreißer erscheinen als ein Kreis, zählen aber einzeln. Auch ein Ausreißer kann ein gültiger Messwert sein. Prüfe die Quelle, bevor du ihn entfernst.

## Warum Quartile unterschiedlich ausfallen können

Der Rechner sortiert die Werte und interpoliert linear an der Position `(n − 1) × p`. Die Zählung beginnt bei 0. Für `p` werden 0,25, 0,5 oder 0,75 eingesetzt. Für `1 2 3 4` ist Q1 gleich 1,75. Das entspricht der Excel-Funktion QUARTILE.INKL (englisch QUARTILE.INC). Wer den Median der unteren und der oberen Hälfte getrennt bestimmt, kann insbesondere bei kleinen Stichproben andere Quartile erhalten.
