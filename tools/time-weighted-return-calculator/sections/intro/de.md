## Wie berechnest du die zeitgewichtete Rendite?

Die zeitgewichtete Rendite (TWR oder TWRR) misst die Wertentwicklung eines Depots unabhängig von Ein- und Auszahlungen. Teile den Anlagezeitraum bei jeder externen Zahlung auf. Dividiere für jeden Teilzeitraum den Depotwert unmittelbar vor der Zahlung durch den Anfangswert. Multipliziere die Wachstumsfaktoren miteinander und ziehe 1 ab. Das nennt man geometrische Verkettung.

Gib den Anfangswert separat ein. Füge zwei Spalten in zeitlicher Reihenfolge ohne Kopfzeile und Tausendertrennzeichen ein. In die erste Spalte kommt der Depotwert **unmittelbar vor** der Zahlung. In die zweite kommt der Zahlungsbetrag. Eine positive Einzahlung erhöht den Anfangswert des nächsten Zeitraums, eine negative Auszahlung senkt ihn. Trage auch den letzten Depotwert ein. Erfolgt am Ende keine Zahlung, gib dafür 0 an.

## Beispiel mit einer Einzahlung und einer Auszahlung

Starte mit **1.000** und gib die folgenden Zeilen ein. Verwende durchgehend dieselbe Währung.

```text
1100 900
1900 -400
1650 0
```

- Der Depotwert steigt auf 1.100. Das entspricht 10 % Rendite. Nach einer Einzahlung von 900 beträgt der Wert 2.000.
- Der Wert sinkt auf 1.900. Die Rendite beträgt −5 %. Nach einer Auszahlung von 400 bleiben 1.500.
- Der Endwert liegt bei 1.650. Im letzten Zeitraum beträgt die Rendite 10 %.

Die kumulierte Rendite beträgt `1,10 × 0,95 × 1,10 − 1 = 14,95 %`. Nach Abzug der Nettoeinzahlungen von 500 ergibt sich ein Anlagegewinn von `1650 − 1000 − (900 − 400) = 150` Geldeinheiten. Der Rechner rundet erst nach der Verkettung.

## Welche Rendite eignet sich zum Vergleich?

Vergleiche die TWR mit einem Referenzindex für denselben Zeitraum und behandle Gebühren und Dividenden auf beiden Seiten gleich. Wiederangelegte Dividenden und Wertpapiergeschäfte im Depot sind interne Vorgänge. Erfasse eine Ausschüttung aus dem Depot als Auszahlung. Der Depotwert unmittelbar davor muss den Betrag noch enthalten.

Die Rendite gilt für den gesamten Zeitraum und ist nicht annualisiert. Wenn du nur die Zahlungstermine und Beträge sowie den Endwert kennst, berechne mit dem [XIRR-Rechner](/de/tools/xirr-calculator/) die annualisierte kapitalgewichtete Rendite. Monatsauszüge allein reichen bei Zahlungen zwischen den Bewertungen nicht für eine exakte TWR. Ohne externe Zahlungen kannst du mit dem [CAGR-Rechner](/de/tools/cagr-calculator/) das Wachstum zwischen zwei Werten auf ein Jahr umrechnen.
