## So zeigst du Koordinaten aus CSV und Excel auf einer Karte an

Öffne eine CSV-, XLSX- oder XLS-Datei. Setze die Spaltenüberschriften in die erste ausgefüllte Zeile und verwende getrennte Spalten für Breiten- und Längengrad. Hat deine Arbeitsmappe mehrere Tabellenblätter, wähle das gewünschte Blatt aus. Das Werkzeug erkennt Überschriften wie `latitude` und `longitude`. Bei anderen Überschriften kannst du die Spalten selbst wählen. Wähle eine Spalte für die Beschriftung, damit du den Namen siehst, wenn du einen Punkt prüfst. Wenn sich eine CSV-Datei nicht öffnen lässt, speichere sie in deinem Tabellenprogramm als CSV UTF-8 und versuche es erneut.

## Welche Koordinaten lassen sich anzeigen?

Verwende WGS 84 und gib Breiten- und Längengrad in Dezimalgrad an, zum Beispiel `40.7128` für den Breitengrad und `-74.0060` für den Längengrad von New York. Der Breitengrad reicht von −90 bis 90, der Längengrad von −180 bis 180. Wenn deine Tabelle X und Y verwendet, ordne X dem Längengrad und Y dem Breitengrad zu. Zeilen mit fehlenden oder ungültigen Koordinaten werden unter Übersprungene Zeilen gezählt. Wandle Adressen oder projizierte Ost- und Nordwerte zuerst um.

## Was enthält die GeoJSON-Datei?

Lade die angezeigten Punkte als GeoJSON-FeatureCollection herunter. Die Koordinaten stehen in der Reihenfolge Längengrad, Breitengrad. Jeder exportierte Punkt enthält die Werte seiner ursprünglichen Zeile als Eigenschaften. Das Ergebnis kannst du in einem GIS oder GeoJSON-Betrachter öffnen. Karte und Dateiverarbeitung laufen direkt in deinem Browser.
