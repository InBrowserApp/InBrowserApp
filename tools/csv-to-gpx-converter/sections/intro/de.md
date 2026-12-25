## Tabellenkoordinaten in GPX umwandeln

Öffne eine UTF-8-CSV- oder TSV-Datei oder kopiere Zellen aus Excel oder Google Sheets und füge sie hier ein. Prüfe Trennzeichen, Kopfzeilenoption und ausgewählte Spalten. Jeder nicht leere Datensatz wird in derselben Reihenfolge zu einem Punkt. Die Vorschau zeigt bis zu fünf Punkte. Lade die vollständige GPX-1.1-Datei herunter, um sie in ein kompatibles GPS-Gerät oder eine Karten-App zu importieren.

Verwende zum Beispiel die Kopfzeile `name,lat,lon,ele`, gefolgt von `Start,48.8583,2.2945,35`. So entsteht ein Punkt namens Start bei 48.8583° Nord und 2.2945° Ost auf 35 Metern Höhe.

## Wegpunkte, Route oder Track?

- **Wegpunkte** sind einzelne Orte wie Campingplätze oder Vermessungsmarken.
- Eine **Route** gibt einer Navigations-App eine geordnete Liste von Zwischenzielen. Die App bestimmt den Weg dazwischen.
- Ein **Track** speichert ein Segment aufeinanderfolgender Positionen. Verwende ihn für einen aufgezeichneten Weg. Der Konverter ergänzt keine Straßen oder Zwischenpunkte.

## Welches Koordinatenformat funktioniert?

Verwende WGS 84 in Dezimalgrad. Süd und West sind negativ. Bei Dezimalkommas trenne Spalten mit Tabulatoren oder Semikolons. Die optionale Zeitstempelspalte akzeptiert Werte wie `2026-05-01T09:30:00Z`, wobei Z für UTC steht. Gib einen Zeitzonenversatz an, wenn du die lokale Zeitzone kennst. Leere Felder für Höhe, Name und Zeit werden ausgelassen.

Prüfe vor dem Export den zuerst gemeldeten Fehler. Eine Kopfzeile zählt als Zeile 1. Öffne die gespeicherte Datei im [GPX-Betrachter](/de/tools/gpx-viewer/). Um aus einer vorhandenen Aufzeichnung eine Tabelle zu erstellen, nutze [GPX zu CSV](/de/tools/gpx-to-csv-converter/).
