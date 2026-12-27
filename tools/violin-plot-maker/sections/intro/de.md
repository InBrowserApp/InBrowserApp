## Wie erstelle ich einen Violinplot aus einer Tabelle?

Lege für jede Gruppe eine eigene Spalte an. So kannst du zum Beispiel die Lieferzeiten auf drei Routen in Minuten vergleichen. Beobachtungen in derselben Zeile müssen nicht zusammengehören. Lass bei kürzeren Stichproben die übrigen Zellen leer und behalte die Trennzeichen bei. Eine Null zählt als Beobachtung.

Füge die Spalten ein und aktiviere bei einer Kopfzeile die Option für Gruppennamen. Verwende das Dezimaltrennzeichen der Seitensprache, auf Deutsch also ein Komma. Wähle für kommagetrennte CSV-Daten ausdrücklich „Komma“. Bei Dezimalkommas trennst du die Spalten mit Tabulatoren oder Semikolons.

## Was sagt die Form des Violinplots aus?

Die geglättete Dichteschätzung wird auf beiden Seiten spiegelbildlich dargestellt. Breitere Stellen zeigen, wo sich Werte häufen. Die vertikale Skala ist für alle Gruppen gleich. Jede Kurve wird einzeln auf dieselbe maximale Breite skaliert. Vergleiche deshalb die Stichprobenumfänge anhand der Zahlen unter den Gruppen.

Der weiße Punkt markiert den Median. Der dunkle Balken reicht vom ersten bis zum dritten Quartil. Wie beim [Boxplot](../box-plot-maker/) werden die Quartile durch lineare Interpolation zwischen den sortierten Werten bestimmt. Bei 1, 2, 3 und 4 beträgt der Median 2,5. Das erste Quartil liegt bei 1,75 und das dritte bei 3,25.

## Wie stark sollte ich glätten?

Für jede Beobachtung wird ein Gauß-Kern verwendet. Standardmäßig gilt für jede Gruppe die Scott-Regel. Die Bandbreite ist die Stichprobenstandardabweichung der jeweiligen Spalte geteilt durch die fünfte Wurzel aus ihrem Stichprobenumfang. Jede Kurve endet am kleinsten und größten beobachteten Wert.

Mit der halben Bandbreite siehst du feinere Details, mit der doppelten glättest du kleine Erhebungen. Verschwindet eine Spitze schon bei einer kleinen Änderung, kann sie durch die Glättung entstanden sein. Blende bei kleinen Stichproben die Einzelwerte ein. Sind alle Werte einer Gruppe gleich, erscheint nur eine Markierung.
