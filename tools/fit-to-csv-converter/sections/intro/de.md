## Trainingsdaten aus einer FIT-Datei exportieren

Öffne eine `.fit`-Aktivität oder Strecke von einer Garmin-Uhr, einem Fahrradcomputer oder einer Trainings-App. Prüfe die Vorschau und lade eine UTF-8-CSV für Excel oder eine andere Tabellenkalkulation herunter. Die Verarbeitung bleibt im Browser. GPS-Koordinaten sind standardmäßig ausgeschaltet. Auch ohne sie können Zeitstempel und Sensordaten personenbezogen sein.

## Die CSV lesen

Jeder FIT-Datensatz wird in ursprünglicher Reihenfolge zu einer Zeile. Aufzeichnungsintervalle können variieren. Verwende die UTC-Zeitstempel, um ein Training über die Zeit darzustellen. Relative Zeitstempel werden nicht zu Kalenderdaten. Enthält die Datei mehrere verbundene FIT-Dateien, kennzeichnet die Dateinummer jeden Teil.

Spalten erscheinen nur bei verfügbaren Daten. Leere Zellen bedeuten fehlende Messwerte. Ein Indoor-Radtraining kann etwa `power_w` und `heart_rate_bpm` ohne GPS-Strecke enthalten. Eine Leistung von 0 W bleibt null. Geschwindigkeit wird in Metern pro Sekunde, Distanz und Höhe in Metern angegeben. Erweiterte Geschwindigkeits- und Höhenwerte haben Vorrang vor Standardfeldern.

## Was der Export auslässt

Die CSV verwendet feste englische Spaltennamen und Dezimalpunkte. Sie enthält gängige Record-Felder und lässt Rundenübersichten, Ereignisse und benutzerdefinierte Entwicklerfelder aus. Die Trittfrequenz steht wie aufgezeichnet in Zyklen pro Minute und kann von den Schritten pro Minute einer Lauf-App abweichen. Öffne den [FIT-Viewer](../fit-viewer/), um die Route zu prüfen oder GPX herunterzuladen. Für eine GPX-Spur nutze [GPX in CSV](../gpx-to-csv-converter/).
