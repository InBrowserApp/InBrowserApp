## TCX-Trainingsdaten für Excel exportieren

Öffne eine UTF-8-`.tcx`-Aktivität oder Strecke, prüfe die Vorschau und lade eine UTF-8-CSV herunter. Jeder Trackpunkt wird in Dateireihenfolge zu einer Zeile. Gruppiere Messwerte anhand von Runden- und Tracknummern. Zeitstempel behalten ihre ursprünglichen Zeitzonenversätze. Aufzeichnungsintervalle können variieren, nutze daher die Zeitspalte für Diagramme.

## Messwerte lesen

Nur Spalten mit Daten erscheinen. Ein Indoor-Radtraining kann beispielsweise `heart_rate_bpm` und `power_w` ohne Route enthalten. Eine leere Zelle bedeutet, dass der Messwert fehlt oder ungültig ist. Aufgezeichnete 0 W bleiben null. Distanz und Höhe sind in Metern, Geschwindigkeit in Metern pro Sekunde angegeben.

Geschwindigkeit, Watt und Laufkadenz stammen aus Garmin-TPX-Erweiterungen. Die CSV führt Laufkadenz getrennt von Trittfrequenz und gibt den ursprünglichen Wert pro Minute aus. Manche Geräte zählen Doppelschritte, sodass 85 beispielsweise 170 Schritten pro Minute entsprechen kann.

## Was bleibt privat?

Die Verarbeitung bleibt im Browser. GPS-Koordinaten sind standardmäßig ausgeschaltet. Die CSV verwendet englische Überschriften und Dezimalpunkte und lässt Namen, Notizen und Rundenübersichten aus. Zeiten und Sensordaten können ein Training dennoch identifizierbar machen. Öffne den [TCX-Viewer](../tcx-viewer/), um eine Route anzusehen. Für FIT-Dateien nutze [FIT in CSV](../fit-to-csv-converter/).
