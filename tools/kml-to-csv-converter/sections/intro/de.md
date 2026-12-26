## So wandeln Sie Google-Earth-Koordinaten in CSV um

Öffnen Sie eine KML- oder KMZ-Datei und prüfen Sie die ersten Zeilen. Jede Koordinate erhält eine eigene Zeile. Enthält die Datei mehrere Typen, wählen Sie „Punkt“ für Ortsmarkierungen oder „Pfad“ für die Eckpunkte einer Route. Laden Sie die CSV herunter und öffnen Sie sie in Excel oder einer anderen Tabellenkalkulation. Zur visuellen Kontrolle nutzen Sie den [KML- und KMZ-Betrachter](../kml-viewer/).

KML gibt den Längengrad zuerst an. Beispielsweise wird `-122.4,37.8,12` zu Breitengrad `37.8`, Längengrad `-122.4` und Höhe `12` Meter. Eine fehlende Höhe bleibt leer. Der Wert wird unverändert übernommen, ohne Anpassung an Gelände oder Höhenmodus.

## Warum erscheint eine Ortsmarkierung mehrfach?

Ein Pfad mit zehn Eckpunkten ergibt zehn Zeilen. Die CSV enthält für jede Koordinate den Namen und den Ordnerpfad. Die Spalten `placemark`, `part` und `vertex` beginnen bei 1, damit sich die ursprüngliche Reihenfolge auch bei gleichen Namen wiederherstellen lässt. Bei Polygonen bezeichnet Ring 0 den äußeren Rand, Ring 1, 2 und weitere die Löcher. Die abschließende Koordinate bleibt erhalten, falls vorhanden. Track-Zeiten werden anhand ihrer Position den Koordinaten zugeordnet.

Die UTF-8-CSV verwendet Kommas und feste englische Spaltennamen. Text, der eine Tabellenformel auslösen könnte, erhält einen vorangestellten Apostroph. Negative Koordinaten bleiben numerisch. Um die Zeilen erneut darzustellen, öffnen Sie die CSV in der [Koordinatenkarte](../csv-excel-coordinate-map/).

## Welche Daten sind enthalten?

Die Umwandlung erfolgt im Browser. Bei KMZ wird das Haupt-KML-Dokument gelesen, bevorzugt `doc.kml` im Stammverzeichnis des Archivs. Netzwerk-Links werden nicht verfolgt. Stile, Bilder, Beschreibungen und benutzerdefinierte Attribute werden ausgelassen. Um Geometrien als Kartenobjekte zu erhalten, nutzen Sie [KML zu GeoJSON](../kml-geojson-converter/).

Das Haupt-KML-Dokument darf bis zu 8 MiB groß sein und bis zu 100.000 Koordinaten enthalten. Wiederholte Namen, Ordnerpfade und Zeiten sind insgesamt auf 8 Millionen Zeichen begrenzt. Exportieren Sie bei größeren Karten einzelne Ordner aus Google Earth.
