## Strom, Spannungsabfall und Leistung in einer Gleichstromschaltung berechnen

Wählen Sie **Reihe**, **Parallel** oder **Gemischt**. Stellen Sie dann die Quellspannung und die Werte für `R1`, `R2` und `R3` ein. Für jeden Widerstand können Sie `Ω`, `kΩ` oder `MΩ` auswählen. Schaltplan und Ergebnisse aktualisieren sich bei jeder Änderung. Beim Wechsel der Verschaltung bleiben Ihre Werte erhalten. So sehen Sie direkt, wie sich die Ergebnisse bei denselben Bauteilen ändern.

Die Ergebnisse zeigen den Ersatzwiderstand aus Sicht der Quelle, den Gesamtstrom und die gesamte in den Widerständen umgesetzte Leistung. In der Tabelle stehen der Spannungsabfall, der Strom und die Leistung für jeden Widerstand. Das Modell verwendet eine ideale Gleichspannungsquelle und Widerstände mit festen Werten.

## Eine gemischte Schaltung ausprobieren

Im Startbeispiel liegt `R1 = 100 Ω` in Reihe mit der Parallelschaltung aus `R2 = 200 Ω` und `R3 = 300 Ω`. Der Ersatzwiderstand der Parallelschaltung beträgt `120 Ω`. Daraus ergibt sich ein Gesamtwiderstand von `220 Ω`. Mit einer Quellspannung von `9 V` fließt ein Gesamtstrom von etwa `40.91 mA`. Über `R1` fallen rund `4.09 V` ab. Über jedem der beiden parallelen Zweige liegen damit `4.91 V`. Wechseln Sie mit denselben Bauteilen zu **Reihe**. Der Gesamtwiderstand steigt auf `600 Ω` und der Strom sinkt auf `15 mA`.

## Wie wirkt sich die Verschaltung aus?

- In einer Reihenschaltung addieren sich die Widerstandswerte. Durch alle Widerstände fließt derselbe Strom. An einem größeren Widerstand fällt mehr Spannung ab.
- In einer Parallelschaltung liegt an allen Widerständen dieselbe Spannung an. Die Ströme der einzelnen Zweige ergeben zusammen den Gesamtstrom. Der Ersatzwiderstand ist der Kehrwert der Summe der Kehrwerte der Einzelwiderstände.
- Berechnen Sie für die gemischte Schaltung zuerst den Ersatzwiderstand der Parallelschaltung. Addieren Sie dann den Widerstand, der in Reihe liegt.

Mit dem ohmschen Gesetz `V = I × R` können Sie Spannung und Strom für jedes Bauteil überprüfen. Die Leistung ergibt sich aus `P = V × I`. Bei negativer Quellspannung wechseln Strom und Spannungsabfall im Vergleich zu den Bezugssymbolen im Schaltplan ihr Vorzeichen. Die Widerstände setzen weiterhin eine positive Leistung um.
