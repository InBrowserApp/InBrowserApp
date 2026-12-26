## Schnittgeschwindigkeit und Vorschub beim Fräsen berechnen

Beginnen Sie mit der Schnittgeschwindigkeit und dem Vorschub pro Zahn, die der Werkzeughersteller für Werkstoff und Bearbeitung angibt. Geben Sie den effektiven Schneidendurchmesser und die Zahl der Schneiden ein, die pro Umdrehung schneiden. Bei einem üblichen vierschneidigen Schaftfräser geben Sie 4 ein. Beim Wechsel der Einheiten werden Ihre Eingaben umgerechnet; so lässt sich eine Tabelle in Zoll auch für eine metrische CNC-Fräse verwenden.

### Von der Schnittgeschwindigkeit zur Spindeldrehzahl

Bei einer Umdrehung legt die Schneide die Strecke `π × Durchmesser` zurück. Für den Durchmesser in Millimetern und die Schnittgeschwindigkeit in m/min gilt `Drehzahl = 1000 × Schnittgeschwindigkeit / (π × Durchmesser)`. Bei Zoll und Fuß pro Minute (SFM) ersetzen Sie 1000 durch 12.

Der Vorschub pro Zahn (in Werkzeugtabellen auch Spanlast genannt) ist der Weg, den der Fräser zwischen aufeinanderfolgenden Schneiden zurücklegt. Multiplizieren Sie ihn mit der effektiven Schneidenzahl für den Vorschub pro Umdrehung und anschließend mit der Spindeldrehzahl für den Tischvorschub in mm/min oder Zoll pro Minute (IPM).

### Was tun, wenn die Maschine den Zielwert nicht erreicht?

Ein 10-mm-Fräser bei 120 m/min ergibt etwa 3819,72 U/min. Auf 3819 U/min abgerundet ergeben vier Schneiden und 0,05 mm pro Zahn `3819 × 4 × 0,05 = 763,8 mm/min`.

Ist der Vorschub auf 600 mm/min begrenzt, muss die Spindel auf `600 / (4 × 0,05) = 3000 U/min` verlangsamt werden, um den Vorschub pro Zahn beizubehalten. Die tatsächliche Schnittgeschwindigkeit sinkt auf etwa 94,25 m/min. Ist die maximale Spindeldrehzahl noch niedriger, hat diese Grenze Vorrang.

Prüfen Sie, ob die Drehzahl über der Mindestdrehzahl der Spindel liegt und die niedrigere Schnittgeschwindigkeit zu Werkzeug und Werkstück passt. Radiale Zustellung, Spanverdünnung, Werkzeugauskragung und Maschinensteifigkeit beeinflussen den geeigneten Vorschub pro Zahn. Der Rechner berücksichtigt diese Faktoren nicht.

Für kreisförmige Lochbilder liefert der [Lochkreisrechner](/de/tools/bolt-circle-calculator/) die Mittelpunktskoordinaten. Sie können vor dem Einrichten auch eine [CAD-Zeichnung vermessen](/de/tools/cad-measurement/).
