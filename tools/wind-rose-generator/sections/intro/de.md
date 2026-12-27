## Wie erstelle ich eine Windrose aus einer Tabelle?

Füge eine Messung pro Zeile ein, zuerst die Windrichtung, dann die Geschwindigkeit. Die Zeile `270;4` bedeutet Wind aus Westen (W) mit einer Geschwindigkeit von 4 in der gewählten Einheit. Sowohl 0° als auch 360° stehen für Norden. Geben deine Daten die Richtung an, in die der Wind weht, addiere 180°. Ziehe bei einem Ergebnis ab 360° wieder 360° ab.

Wähle die Einheit deiner Messwerte und gib die Schwellenwerte in derselben Einheit ein. Ein Wechsel der Beschriftung rechnet die Zahlen nicht um. Für Zeitanteile brauchst du Messungen in gleichmäßigen Abständen. Jede Zeile zählt gleich viel, daher haben Zeiträume mit häufigeren Messungen mehr Gewicht.

## Wie lese ich Windrichtung und Geschwindigkeitsklassen ab?

Jeder Strahl zeigt in die Richtung, aus der der Wind kam. Seine Länge gibt an, wie häufig der Wind aus diesem Sektor wehte. Die farbigen Abschnitte teilen den Strahl nach Windgeschwindigkeit auf. Die niedrigsten Geschwindigkeiten liegen innen. Lies die Prozentwerte anhand der Ringabstände ab.

Bei acht Sektoren reicht der Nordsektor von 337,5° bis 360° und von 0° bis unter 22,5°. Genau 22,5° zählt bereits zu Nordost (NE). Bei 16 Sektoren ist jeder 22,5° breit. Die erste Grenze im Uhrzeigersinn ab Norden liegt bei 11,25°.

## Wie wirkt sich Windstille auf die Prozentwerte aus?

Im Beispiel gelten Geschwindigkeiten unter 1 m/s als Windstille. Die erste Klasse beginnt bei 1 m/s, die zweite bei 3 m/s und die dritte bei 6 m/s. Du kannst die Schwellenwerte ändern. Ein Messwert genau auf einer Grenze gehört zur dort beginnenden Klasse. Liegt die Schwelle für Windstille bei null, zählt nur die Geschwindigkeit null als Windstille. Gib dafür ohne Richtungsangabe `;0` ein.

Bei acht Sektoren entfallen fünf der 20 Messungen auf Westwind. Der Strahl nach Westen erreicht also 25 %. Zwei Messungen mit Windstille entsprechen 10 %. Die Strahlen zusammen bilden die übrigen 90 % ab. Die CSV-Datei enthält die Anzahl der Messungen je Geschwindigkeitsklasse und die Häufigkeit jeder Windrichtung.
