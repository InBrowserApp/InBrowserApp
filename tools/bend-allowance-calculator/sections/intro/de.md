## Vom gebogenen Winkel zur ebenen Platine

Verwende diesen Rechner für eine Biegung mit konstantem Innenradius. Gib Blechdicke und fertigen Innenradius in derselben Einheit ein. Der Biegewinkel beschreibt die Drehung aus der flachen Ausgangslage. Wenn die Zeichnung den Innenwinkel angibt, ziehe ihn von 180° ab.

Verlängere für die Abwicklungslänge die beiden Außenflächen bis zu ihrem gedachten Schnittpunkt. Miss A und B von dieser Ecke bis zu den Enden. Wenn die beiden geraden Längen bis zu den Tangentialpunkten bereits bekannt sind, addiere die Biegezugabe direkt dazu.

## Biegezugabe und Biegeverkürzung

Die neutrale Faser behält beim Biegen ihre Länge. Der K-Faktor ist ihr Abstand von der Innenfläche geteilt durch die Blechdicke. Bei der Dicke T, dem Innenradius R und dem Biegewinkel θ im Bogenmaß ist die Bogenlänge entlang dieser Schicht die **Biegezugabe**.

- Biegezugabe `BA = θ × (R + K × T)`
- Außenrücksprung je Schenkel `S = (R + T) × tan(θ / 2)`
- Biegeverkürzung `BD = 2 × S − BA`
- Abwicklungslänge `L = A + B − BD`

Bei einer Biegung um 90° in 2 mm dickem Blech mit 3 mm Innenradius und K = 0,4 beträgt die Biegezugabe 5,969 mm und jeder Rücksprung 5 mm. Ziehe die Biegeverkürzung von 4,031 mm einmal von der Summe der Außenschenkel mit 50 mm und 30 mm ab. Die Platine ist 75,969 mm lang.

## K-Faktor wählen

Der Ausgangswert 0,4 ist ein Beispiel. Werkstoff, Werkzeug und Umformverfahren beeinflussen das Ergebnis. Verwende eine Biegetabelle aus der Fertigung oder prüfe ein Probestück, bevor du eine Serie zuschneidest. Ein Schenkel, der kürzer als der Rücksprung ist, erreicht den Tangentialpunkt nicht. Das verwendete Werkzeug kann einen längeren Schenkel erfordern.

Dieses Modell berücksichtigt weder Falze noch mehrere Biegungen. Mit der Platinenlänge kannst du das [Metallgewicht](../metal-weight-calculator/) schätzen oder wiederholte Schnitte mit dem [Zuschnittoptimierer](../linear-cut-list-optimizer/) planen.
