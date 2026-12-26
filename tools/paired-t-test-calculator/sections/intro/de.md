## Wann ein gepaarter t-Test geeignet ist

Verwende einen gepaarten t-Test, um zwei Ergebnisse derselben Schülerin oder desselben Schülers, Messwerte zweier Instrumente an denselben Objekten oder Messungen bewusst zusammengestellter Paare zu vergleichen. Jede Zeile muss sich auf dasselbe Paar beziehen. Werden die Spalten getrennt sortiert, geht diese Zuordnung verloren. Für unabhängige Gruppen verwende den [t-Test für zwei unabhängige Stichproben](../two-sample-t-test-calculator/).

Füge zwei numerische Spalten ohne Überschrift ein. Jede Zeile enthält zuerst den Vorher- und dann den Nachher-Wert. Fehlt eine Messung, prüfe die Ausgangsdaten. Verschiebe verbleibende Werte niemals nach oben, um eine Lücke zu füllen. Der Test verwendet nur vollständige Paare.

## Beispiel mit Vorher- und Nachher-Werten

Im Beispiel ändert sich der erste Wert von 68 auf 72, eine Differenz von +4. Die acht Differenzen sind 4, 2, −1, 5, 3, 1, 2 und 0. Die mittlere Zunahme beträgt 2 Punkte, mit einem 95-%-Konfidenzintervall von etwa 0,33 bis 3,67 Punkten.

Der Test ergibt `t = 2.828` bei 7 Freiheitsgraden und einen zweiseitigen p-Wert von etwa 0,0255. Werden die Spalten vertauscht, ändern sich die Vorzeichen der mittleren Differenz und der t-Statistik. Das Intervall wird zu etwa −3,67 bis −0,33 und der p-Wert bleibt gleich.

## Formel und Interpretation

Subtrahiere für jede Zeile die erste Messung von der zweiten. Sei `n` die Anzahl der Paare, `d` der Mittelwert der Differenzen und `s` deren Stichprobenstandardabweichung. Der Standardfehler ist `s / √n`. Teile die mittlere Differenz durch diesen Standardfehler, um `t` zu erhalten. Das 95-%-Intervall reicht auf beiden Seiten des Mittelwerts jeweils um einen kritischen t-Wert mal Standardfehler, bei `n − 1` Freiheitsgraden.

Der Test setzt unabhängige Paare voraus. Prüfe bei kleinen Stichproben, ob die **Differenzen** annähernd normalverteilt sind und keine starken Ausreißer aufweisen. Sind alle Differenzen gleich, ist der Standardfehler null und der Test kann nicht berechnet werden.

Unter diesen Voraussetzungen und bei einer mittleren Differenz von null in der Grundgesamtheit ist der p-Wert die Wahrscheinlichkeit einer t-Statistik, die in einer der beiden Richtungen mindestens ebenso weit von null entfernt ist. Beurteile anhand der geschätzten Veränderung und ihres [Konfidenzintervalls](../confidence-interval-calculator/) Größe und Unsicherheit des Effekts. Ein kleiner p-Wert allein belegt keine Kausalität.
