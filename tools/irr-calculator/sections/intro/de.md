## Internen Zinsfuß berechnen

Gib die Anfangsinvestition als positiven Betrag ein. Der Rechner behandelt sie als Auszahlung zum Zeitpunkt null. Füge die anschließenden Nettozahlungen in derselben Währung der Reihe nach ein, einen Betrag pro Zeile. Verwende ein Minuszeichen für zusätzliche Ausgaben und `0` für eine Periode ohne Zahlung. Das Löschen einer Null verschiebt spätere Zahlungen nach vorn und ändert die Rendite.

Jede Zeile steht für das Ende einer gleich langen Periode. Jährliche Zahlungen ergeben einen jährlichen IRR, monatliche einen monatlichen IRR. Zur Annualisierung einer Monatsrendite verwende `(1 + r)^12 − 1`, wobei r die Monatsrendite als Dezimalzahl ist. Bei unregelmäßigen Daten verwende die XINTZINSFUSS-Funktion einer Tabellenkalkulation.

## IRR-Formel und Beispiel

Der IRR ist der Abzinsungssatz, bei dem der Kapitalwert null beträgt. Bei einer Investition von 1.000 und jährlichen Einnahmen von 300, 400 und 528 beträgt der jährliche IRR **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Die Einnahmen summieren sich auf 1.228; der nicht abgezinste Gewinn beträgt 228. Gib in Excel `-1000`, `300`, `400` und `528` in die Zellen A1 bis A4 ein und verwende `=IKV(A1:A4)`. Ein negatives Ergebnis ist möglich: Eine Investition von 1.000 und eine Rückzahlung von nur 900 ein Jahr später ergeben −10%.

## Wann ist der IRR eindeutig?

Dieser Rechner akzeptiert einen einzigen Vorzeichenwechsel von Auszahlungen zu Einzahlungen; Nullen werden ignoriert. Weitere Wechsel können mehrere IRR ergeben. Die Zahlungsströme `-100, 230, -132` haben beispielsweise zwei Renditen: 10% und 20%. Vergleiche Projekte mit dem [Kapitalwertrechner](/de/tools/npv-calculator/) bei einem gewählten Abzinsungssatz, besonders wenn sie unterschiedlich groß sind.

Wenn nur Anfangs- und Endwert ohne Zwischenzahlungen vorliegen, verwende den [CAGR-Rechner](/de/tools/cagr-calculator/).
