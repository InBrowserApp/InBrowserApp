## Zeitstempel zu einem GPX-Track hinzufügen

Ein in einem Karteneditor gezeichneter Track kann Positionen ohne Zeiten enthalten. Um eine Tour in einer Wiedergabe-App anzusehen, öffne die GPX-Datei, lege den Start in UTC fest und gib Durchschnittsgeschwindigkeit oder Gesamtdauer ein. Prüfe das geschätzte Ende und lade die neue Datei herunter. Die Zeitstempel sind simuliert und können eine aufgezeichnete Fahrt nicht wiederherstellen.

Ein 6 km langer Track bei 12 km/h dauert beispielsweise 30 Minuten. Bei Start um 09:00 UTC liegt ein Punkt nach 2 km bei 09:10 und das Ende bei 09:30. Die Eingabe von 30 Minuten ergibt dieselben Zeiten.

## Wie werden die Zeiten verteilt?

Jeder Punkt erhält einen Anteil der verstrichenen Zeit proportional zur bisher zurückgelegten Strecke. Die Entfernung folgt dem Großkreisbogen zwischen aufeinanderfolgenden Punkten ohne Höhenunterschiede. Eng beieinanderliegende Punkte erhalten kleinere Zeitabstände. Gleiche Positionen können einen Zeitstempel teilen und Zeiten werden auf Millisekunden gerundet.

Tracks und Segmente laufen in Dateireihenfolge. Ein neues Segment beginnt am Ende des vorherigen, ohne Strecke über die Unterbrechung hinzuzufügen. Die Schätzung enthält keine Stopps oder Geschwindigkeitsänderungen.

## Was ändert sich in der Datei?

Der Download ergänzt oder ersetzt die Zeit jedes Trackpunkts (`trkpt`). Höhen, Erweiterungen, Routen und Wegpunkte bleiben erhalten. Das Original bleibt auf deinem Gerät. Die Kopie enthält weiterhin Standortdaten. Nutze den [GPX-Track-Trimmer](../gpx-track-trimmer/), um private Abschnitte zu entfernen.

Hat der Track bereits genaue Intervalle, aber eine falsche Uhrzeit, nutze den [GPX-Zeitverschieber](../gpx-time-shifter/), um diese Intervalle zu erhalten.
