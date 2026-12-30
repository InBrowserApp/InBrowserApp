## Deine Letterboxd-Statistik abrufen

Exportiere deine Daten in den [Dateneinstellungen von Letterboxd](https://letterboxd.com/settings/data/). Entpacke das ZIP-Archiv und wähle `diary.csv` im Hauptverzeichnis. Die Datei bleibt im Browser. Mit dem Beispiel kannst du die Diagramme auch ohne Konto ausprobieren.

Wähle ein Jahr aus, um alle zwölf Monate zu sehen, auch die ohne Filmsichtungen. Kopiere die Zusammenfassung für dein Filmtagebuch. Sie enthält Zahlen und Bewertungen, aber keine Filmtitel oder Tags.

## Was zählt als Sichtung?

Jeder Eintrag zählt einmal. Zwei Filme am Samstag ergeben zwei Sichtungen an einem Tag. Siehst du einen davon am Sonntag noch einmal und trägst ihn ein, sind es drei Sichtungen an zwei Tagen. Nur Zeilen mit `Yes` in der Spalte `Rewatch` gelten als erneute Sichtung.

Die Diagramme verwenden `Watched Date` im Format `YYYY-MM-DD`. Stehen nach der Bearbeitung in einer Tabelle Datumsangaben wie `03/04/21` in der Datei, wähle die passende Reihenfolge von Monat und Tag. Zweistellige Jahreszahlen stehen für 2000–2099. Öffne im Zweifel die Original-CSV aus dem ZIP. Ein am 2. Januar nachgetragener Film vom 31. Dezember zählt zum Dezember. `Date` ist das Eintragsdatum, `Year` das Erscheinungsjahr. Einträge ohne gültiges Sichtungsdatum erhöhen die Gesamtzahl der Sichtungen, aber nicht die Zahl der Tage.

## So berechnet sich die Durchschnittsnote

Es zählen nur Wertungen von einem halben bis fünf Sternen in Halbsternschritten. Bei 4 Sternen, 3½ Sternen und einer unbewerteten Sichtung ergibt sich aus zwei Bewertungen ein Schnitt von 3,75 Sternen. Die Verteilung zeigt, wie oft du jede Note vergeben hast.

`watched.csv` und `ratings.csv` enthalten nicht denselben Verlauf wie das Tagebuch. Für einen Netflix-Export verwende [Netflix-Wiedergabestatistik](../netflix-viewing-stats/).
