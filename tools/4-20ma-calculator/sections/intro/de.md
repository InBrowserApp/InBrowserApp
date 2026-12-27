## Wie wandle ich 4–20 mA in einen Prozesswert um?

Gib die an einem linearen Messumformer für 4 mA und 20 mA eingestellten Werte ein. Wähle die bekannte Größe und gib ihren Messwert ein. Die anderen Werte werden sofort aktualisiert. Die optionale Einheit beschriftet Messwert und fünf Kalibrierpunkte. Eine Änderung der Beschriftung rechnet keine Einheiten um.

Bei einem Temperaturmessumformer mit −50 °C bei 4 mA und 150 °C bei 20 mA liegen gemessene 12 mA in der Mitte der Messspanne. Die Temperatur beträgt 50 °C. Hier bezeichnet 4 mA den Bereichsanfang, obwohl die Temperatur dort unter null liegt.

## Wie finde ich den erwarteten Strom?

Die Stromspanne beträgt 16 mA. Mit `A` und `B` als Werten bei 4 und 20 mA ist der Anteil der Spanne `f = (I − 4) / 16` für Strom in mA. Der Prozesswert ist `A + f × (B − A)`. Für die Rückrechnung aus `x` verwende `f = (x − A) / (B − A)` und `I = 4 + 16 × f`.

Im Temperaturbeispiel liegen 100 °C bei 75 % der Spanne, also sind 16 mA zu erwarten. Absteigende Bereiche funktionieren ebenfalls. Bei 10 bar bei 4 mA und 0 bar bei 20 mA ergeben 8 mA einen Wert von 7,5 bar.

## Messumformer oder SPS-Eingang prüfen

Kopiere die Tabelle, um erwartete Werte bei 4, 8, 12, 16 und 20 mA mit Anzeige oder SPS zu vergleichen. Misst du Spannung an einem bekannten Widerstand, nutze zuerst das [ohmsche Gesetz](/de/tools/ohms-law-calculator/). Beispielsweise ergeben 3 V an 250 Ω 12 mA.

Werte außerhalb des eingestellten Bereichs werden extrapoliert. Ein Gerät kann den Ausgang begrenzen oder einen Fehler signalisieren. Prüfe seine Dokumentation vor der Interpretation. Die Rechnung nimmt ein lineares Signal an. Bei einem Differenzdrucksignal, dessen Wurzel noch gezogen werden muss, ist der Prozentwert der Druckspanne nicht der Prozentwert des Durchflusses. Für andere lineare Signalbereiche nutze die [lineare Interpolation](/de/tools/linear-interpolation-calculator/).
