## Eine Route dekodieren

Wähle **Dekodieren** und füge die rohe kodierte Polyline aus einer Routing-Antwort ein. Kopiere die Koordinaten oder prüfe die Form auf der Offline-Karte. Jede Zeile beginnt mit dem Breitengrad, gefolgt vom Längengrad. GeoJSON verwendet die umgekehrte Reihenfolge. Eine vorhandene GeoJSON-Route kannst du im [GeoJSON Viewer](../geojson-viewer/) öffnen.

Das [Beispiel von Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=de) ergibt mit fünf Dezimalstellen drei Punkte:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Für die umgekehrte Richtung wähle **Kodieren** und gib ein Paar pro Zeile ein. Trenne die Werte durch ein Komma oder verwende ein Semikolon mit Dezimalkommas wie in `38,5; -120,2`. Leere Zeilen werden übersprungen. Die Reihenfolge der Punkte ist wichtig.

## Welche Genauigkeit ist richtig?

Verwende **5** für das standardmäßige Google-Format und **6** für `polyline6` von Diensten wie OSRM. Die Zeichenfolge enthält diese Einstellung nicht. Eine falsche Genauigkeit kann gültige Koordinaten liefern, die zehnmal zu klein oder zu groß sind. Prüfe vor der Verwendung einen bekannten Punkt.

Beim Kodieren werden Koordinaten auf die gewählte Genauigkeit gerundet und die Änderungen zwischen den Punkten gespeichert. Beim Dekodieren lassen sich verlorene Stellen nicht wiederherstellen. Die Karte verbindet die Punkte, ohne Straßen nachzuschlagen oder Koordinaten an einen Kartenserver zu senden.

## Warum lässt sich eine Polyline nicht dekodieren?

Ein umgekehrter Schrägstrich erscheint in einer JSON-Zeichenfolge als `\\`. Parse zuerst das JSON und füge den tatsächlichen Wert mit einem einzelnen umgekehrten Schrägstrich pro Escape-Paar ein. Füge weder Anführungszeichen noch einen URL-kodierten Wert ein. Das Tool verarbeitet zweidimensionale Polylinien im Google-Format, nicht HERE Flexible Polyline.

Für einen GPX-Track füge Spaltenüberschriften für Breiten- und Längengrad hinzu und verwende den [CSV-zu-GPX-Konverter](../csv-to-gpx-converter/).
