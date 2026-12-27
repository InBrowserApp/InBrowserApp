## Wie viel Wasser kann ein Gerinne führen?

Wähle **Abfluss berechnen**, um den Abfluss bei bekannter Wassertiefe zu schätzen. Wähle **Tiefe berechnen**, um die Normalwassertiefe für einen gewünschten Abfluss zu bestimmen. Miss die Tiefe senkrecht von der Sohle bis zum Wasserspiegel. Beim Wechsel der Einheiten werden Maße und Abfluss umgerechnet.

- Gib für eine rechteckige Rinne die Innenbreite ein und setze die Böschungsneigung auf 0.
- Gib für einen trapezförmigen Graben mit 2 m horizontaler Ausdehnung pro 1 m Höhe den Wert 2 ein. Verwende die flache Sohlbreite ohne Böschungen.
- Setze für ein symmetrisches V-förmiges Gerinne die Sohlbreite auf 0 und gib eine positive Böschungsneigung ein.

Gib das Längsgefälle der Sohle in Prozent ein. Ein Gefälle von 1 m auf 1.000 m entspricht 0,1 %. Sind Höhenunterschied und horizontale Entfernung bekannt, hilft der [Gefällerechner](../slope-calculator/). Wähle Mannings n passend zur Auskleidung und ihrem Zustand. Bewuchs und Ablagerungen erhöhen den Widerstand. Ein höheres n ergibt daher bei gleicher Tiefe weniger Abfluss.

## Beispiel für eine rechteckige Rinne

Bei 2 m Sohlbreite, 1 m Tiefe und senkrechten Wänden beträgt die Durchflussfläche 2 m². Sohle und beide benetzten Wände ergeben einen benetzten Umfang von 4 m. Die freie Oberfläche zählt nicht dazu. Der hydraulische Radius beträgt somit 0,5 m. Bei 0,1 % Sohlgefälle und n gleich 0,015 beträgt die mittlere Geschwindigkeit etwa 1,328 m/s und der Abfluss 2,656 m³/s.

## Manning-Gleichung und Normalwassertiefe

Für Sohlbreite b, Wassertiefe y und Böschungsneigung z gilt für die Fläche `A = y(b + zy)` und für den benetzten Umfang `P = b + 2y√(1 + z²)`. Der hydraulische Radius ist `R = A/P`. Mit dem Gefälle S als Dezimalzahl lauten die metrischen Gleichungen `V = R^(2/3) × √S / n` und `Q = AV`. Angaben in Fuß werden für die Berechnung in Meter umgerechnet. Der Rechner verändert y, bis der berechnete Abfluss dem Zielwert entspricht.

Die Schätzung setzt voraus, dass Energiegefälle und Sohlgefälle gleich sind. Rückstau, Krümmungen und Querschnittsänderungen können den Wasserstand verändern. Berücksichtige beim Vergleich mit der Böschungshöhe den Freibord gesondert. Bei einem vollen Rohr mit bekannter Geschwindigkeit hilft der [Rohrdurchflussrechner](../pipe-flow-rate-calculator/).
