## XIRR anhand der Zahlungstermine berechnen

XIRR misst die annualisierte, kapitalgewichtete Rendite einer Anlage. Dabei zählen Betrag und Zeitpunkt jeder Zahlung. Geld, das du im Juli einzahlst, hat weniger Zeit, Erträge zu erzielen, als eine Einzahlung im Januar.

Füge zwei Tabellenspalten ohne Kopfzeile ein, zuerst das Datum und dann den Betrag. Verwende durchgehend dieselbe Währung. Gib Käufe und Gebühren mit Minuszeichen ein, Entnahmen und Ausschüttungen als positive Beträge. Hältst du die Anlage noch, ergänze ihren Marktwert am Bewertungsstichtag als positiven Betrag. Lass wiederangelegte Dividenden weg, die das Konto nie verlassen haben.

## Beispiel mit einer zusätzlichen Einzahlung

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Du hast 1.500 investiert und am Ende 1.650. Der Gewinn von 150 entspricht 10 % des eingesetzten Kapitals. Die annualisierte Rendite beträgt rund **12,0487 %**, weil die zweite Einzahlung nur 184 Tage angelegt war. Stehen die Termine in A1:A3 und die Beträge in B1:B3, kannst du das Ergebnis in Excel oder Google Tabellen mit deutschen Funktionsnamen über `=XINTZINSFUSS(B1:B3;A1:A3)` prüfen.

## Wie sich die Zahlungstermine auswirken

XIRR ermittelt den jährlichen Zinssatz `r`, bei dem die Summe aller Terme `Betrag / (1 + r)^(Tage / 365)` null ergibt. Die Tage zählen ab der ersten Zahlung. Der 29. Februar zählt mit, der Nenner bleibt 365. Bei kurzer Haltedauer kann die auf ein Jahr hochgerechnete Rendite sehr hoch ausfallen.

Der Rechner sortiert die Zeilen nach Datum. In die Gesamtsummen fließen die einzelnen Zahlungen ein. Für Rendite und Laufzeit zählen nur Tagessalden ungleich null. Alle Nettoeinzahlungen müssen vor dem ersten Nettorückfluss liegen. Weitere Vorzeichenwechsel können mehrere Zinssätze oder keine Lösung ergeben.

Für regelmäßige Zahlungsabstände eignet sich der [IRR-Rechner](/tools/irr-calculator/). Kennst du nur Anfangs- und Endwert, nutze den [CAGR-Rechner](/tools/cagr-calculator/). Alle Berechnungen laufen in deinem Browser.
