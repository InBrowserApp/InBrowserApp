## Die Google Maps-Zeitachse als GPX speichern

Exportiere die Zeitachse auf deinem Smartphone. Unter Android findest du die Zeitachse in den Standorteinstellungen.

**iPhone** · Google Maps → Einstellungen → Standort und Datenschutz / Persönliche Inhalte

Die Menünamen können je nach Version abweichen. Öffne hier die exportierte Datei `Timeline.json` oder `location-history.json`. Der Browser liest sie lokal, ohne Kartenmaterial abzurufen.

Lass beide Datumsfelder leer, um die gesamte Datei zu übernehmen. Alternativ kannst du ein Start- oder Enddatum festlegen und den Zeitraum anwenden. Beide Tage zählen vollständig nach koordinierter Weltzeit (UTC). Prüfe den Zeitraum und lade den GPX-1.1-Track herunter. Öffne ihn im [GPX-Viewer](/de/tools/gpx-viewer/) oder [wandle GPX in CSV um](/de/tools/gpx-to-csv-converter/), um die Daten in einer Tabelle auszuwerten.

## Welche Positionen und Zeiten werden übernommen?

Der Konverter liest `timelinePath`-Punkte aus `semanticSegments` oder einer Liste auf der obersten Ebene. Manche Exporte enthalten für jeden Punkt Koordinaten wie `35.68°, 139.76°` und einen eigenen Zeitstempel. Andere verwenden `geo:35.68,139.76` und geben die Minuten seit Beginn des Segments an.

Ein Segment mit der Startzeit `2024-03-01T00:55:00+01:00` beginnt am 29. Februar um 23:55 Uhr UTC. Zehn Minuten später ist es der 1. März um 00:05 Uhr UTC. Bei einer Auswahl nur für den 1. März bleibt der zweite Punkt erhalten.

## Warum hat der Track Lücken?

Jeder Pfad bleibt separat. Ungültige und herausgefilterte Punkte unterbrechen das Segment ebenfalls. Ortsbesuche, Aktivitätsübersichten und alte Takeout-Dateien im Format `Records.json` sind ausgeschlossen. Der Konverter ergänzt weder fehlende Positionen noch Straßen zwischen den Messpunkten.

Die Datei kann deinen Wohnort oder Arbeitsplatz verraten. Mit dem [GPX-Track-Kürzer](/de/tools/gpx-track-trimmer/) kannst du sensible Start- und Endpunkte vor dem Teilen entfernen.
