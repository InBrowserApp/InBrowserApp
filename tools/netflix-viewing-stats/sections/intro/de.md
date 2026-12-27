## Netflix-Wiedergabeverlauf herunterladen

Öffne dein Netflix-Konto im Browser. Wähle unter Profile das gewünschte Profil und öffne den Titelverlauf. Scrolle nach unten und wähle Alle herunterladen. Falls die Menünamen abweichen, folge der [Netflix-Anleitung](https://help.netflix.com/de/node/101917). Öffne die entstandene CSV hier, meist `NetflixViewingHistory.csv`. Eine Kontoverbindung ist nicht nötig.

Verwende die Datei eines einzelnen Profils mit Überschrift, Titel und Datum in dieser Reihenfolge. Der größere Kontodatenexport `ViewingActivity.csv` hat ein anderes Layout. Öffne jeweils eine Datei. Die Analyse läuft lokal und das Leeren entfernt den Bericht von der Seite.

## Dein Wiedergabejahr erkunden

Vergleiche Jahreszahlen oder wähle ein Jahr für die Monatsübersicht. Klappe ein aktives Datum auf, um bis zu zehn Einträge zu sehen. Die Zusammenfassung enthält bis zu fünf aktivste Daten. Bei Gleichstand steht das jüngste Datum zuerst. Beim Kopieren der Zusammenfassung fehlen die Titel.

Drei Folgen am Freitag und ein Film am Samstag ergeben vier Einträge, zwei aktive Tage und eine Serie von zwei Tagen. Eine wiederholte Zeile ergänzt einen Eintrag, aber keinen neuen Titel oder Tag. Titel werden nach Entfernen äußerer Leerzeichen vollständig verglichen. Die Datei enthält keine Dauer und zeigt weder Wiedergabestunden noch ob ein Film beendet wurde.

## Daten und Serien

Die längste Serie zählt aufeinanderfolgende Kalendertage mit mindestens einem Eintrag. Bei Auswahl aller Jahre kann sie den Jahreswechsel überschreiten. Ein gewähltes Jahr begrenzt die Serie auf dieses Jahr.

Kann `03/04/24` sowohl den 4. März als auch den 3. April bedeuten und klärt die Datei die Reihenfolge nicht, wähle Monat oder Tag zuerst. Zweistellige Jahre gelten als 2000–2099. Für bearbeitete Exporte nutze den [Datumsformat-Konverter](/de/tools/date-format-converter/) und den [CSV-Editor](/de/tools/csv-editor/) zur Prüfung der Spalten.
