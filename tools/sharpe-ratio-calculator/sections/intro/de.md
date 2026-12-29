## Was misst die Sharpe-Ratio?

Die Sharpe-Ratio zeigt die Rendite einer Anlage über einer risikofreien Alternative je Volatilitätseinheit. Vergleiche Fonds mit denselben Zeiträumen, Währungen und risikofreien Referenzwerten. Sind beide Quotienten positiv, bedeutet ein höherer Wert mehr Überrendite je Risikoeinheit.

## Berechnung aus Jahreswerten

Ziehe den jährlichen risikofreien Zinssatz von der arithmetisch gemittelten Jahresrendite ab und teile durch die jährliche Standardabweichung der Renditen. Bei 12 % durchschnittlicher Rendite, 15 % Volatilität und 3 % risikofreiem Zinssatz ergibt sich `(12 − 3) / 15 = 0.60`. Das Ergebnis ist einheitenlos. Die [durchschnittliche jährliche Wachstumsrate](../cagr-calculator/) misst das Wachstum mit Zinseszins und kann vom arithmetischen Mittel abweichen.

## Berechnung aus monatlichen Renditen

Füge eine Spalte aufeinanderfolgender monatlicher Renditen in Prozent ein, einschließlich Verlusten und Monaten ohne Rendite. Verwende Gesamtrenditen mit wiederangelegten Ausschüttungen, keine Kurse oder Kontostände. Leerzeilen werden ignoriert; prüfe daher, ob Monate fehlen. Alle Berechnungen erfolgen im Browser.

Der Rechner wandelt einen konstanten effektiven jährlichen risikofreien Zinssatz in einen Monatszins um: Er zieht die zwölfte Wurzel aus eins plus dem dezimalen Zinssatz und zieht eins ab. Diesen Monatszins zieht er von der durchschnittlichen Monatsrendite ab, teilt durch die Stichprobenstandardabweichung (mit `n − 1`) und multipliziert zur Annualisierung mit `√12`.

Bei monatlichen Renditen von 3 %, −1 % und 1 % und einem risikofreien Zinssatz von null beträgt der Mittelwert 1 % und die Stichprobenstandardabweichung 2 %. Der annualisierte Quotient beträgt etwa 1,732. Drei Monate veranschaulichen die Rechnung, liefern aber eine sehr unsichere Schätzung. Die Skalierung mit der Quadratwurzel setzt unkorrelierte Monatsrenditen mit stabiler Varianz voraus.

## Kann die Sharpe-Ratio negativ sein?

Ja. Ein negativer Quotient bedeutet, dass die Anlage weniger als die risikofreie Alternative erwirtschaftet hat. Bei gleicher negativer Überrendite rückt der Quotient mit steigender Volatilität näher an null; vergleiche daher Renditen und Risiken auch getrennt. Bei null Volatilität ist der Quotient nicht definiert. Für deine persönliche Rendite bei Ein- und Auszahlungen an unterschiedlichen Tagen nutze den [XIRR-Rechner](../xirr-calculator/).
