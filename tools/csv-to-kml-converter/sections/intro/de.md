## Tabellenzeilen in Google-Earth-Ortsmarkierungen umwandeln

Öffne eine UTF-8-CSV- oder TSV-Datei oder füge Zellen aus Excel oder Google Sheets ein. Prüfe Trennzeichen, Spaltenüberschriften und ausgewählte Felder. Jede nicht leere Datenzeile wird zu einer Ortsmarkierung. Nur ausgewählte Spalten werden exportiert. Die Verarbeitung bleibt im Browser.

Verwende Dezimalgrad nach WGS 84. Süd und West sind negativ. Ohne Überschriften steht der Breitengrad zuerst und der Längengrad danach. Bei Dezimalkommas verwende Tabulatoren oder Semikolons zwischen Spalten. Beispielsweise wird `48.8583,2.2945` in KML zu `2.2945,48.8583`, da in der Datei der Längengrad zuerst steht.

## Namen, Beschreibungen und Pfade

Wähle eine Namensspalte für die Punktbeschriftung und eine Beschreibungsspalte für Klartext im Infofenster. Die optionale Höhe wird in Metern über dem Meeresspiegel angegeben. Eine leere Höhe setzt den Punkt auf den Boden.

Wähle die Pfadoption, um mindestens zwei Punkte in Zeilenreihenfolge zu verbinden. Die Linie folgt dem Boden und ignoriert Punkthöhen. Sie folgt keinen Straßen. Behebe den ersten gemeldeten Fehler vor dem Download. Die Vorschau zeigt bis zu fünf Punkte; die heruntergeladene Datei enthält alle.

Öffne die gespeicherte Datei in Google Earth oder im [KML-Viewer](../kml-viewer/). Für die umgekehrte Umwandlung nutze [KML in CSV](../kml-to-csv-converter/). Für ein GPS-Gerät verwende [CSV in GPX](../csv-to-gpx-converter/).
