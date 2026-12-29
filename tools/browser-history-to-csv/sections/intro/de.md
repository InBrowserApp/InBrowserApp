## Browserverlauf als CSV exportieren

Verwende eine Kopie deines eigenen Desktop-Browserprofils. Suche zuerst den Profilordner und beende den Browser vollständig, bevor du die Datenbank kopierst. Aktuelle Besuche können sonst in einem separaten Write-Ahead-Log verbleiben. Öffne dieses Tool erneut und wähle die Kopie.

- **Chrome oder Edge** — Suche den Profilpfad unter `chrome://version` oder `edge://version`. Kopiere die Datei `History` ohne Erweiterung aus diesem Ordner.
- **Firefox** — Öffne `about:support` und suche den Profilordner. Kopiere `places.sqlite`. Exportiert werden nur Besuche, keine Lesezeichen.

Für Google-Takeout-JSON nutze [Chrome-Verlauf in CSV umwandeln](../chrome-history-to-csv-converter/). Für einen Lesezeichen-HTML-Export nutze [Lesezeichen in CSV umwandeln](../bookmarks-to-csv-converter/).

## Was bedeutet eine Zeile?

Jeder aufgezeichnete Besuch erhält eine Zeile, neueste zuerst. Zwei Besuche derselben Seite ergeben zwei Zeilen. Der Titel stammt aus dem Seiteneintrag und kann sich seit dem Besuch geändert haben. Ein Besuch zeigt den Öffnungszeitpunkt, nicht die Verweildauer.

Der Konverter berücksichtigt die unterschiedlichen Startdaten von Chromium und Firefox. `visited_utc` kann etwa `2024-01-01T00:00:00.123456Z` enthalten. Importiere die Spalte in Excel als Text, um alle sechs Nachkommastellen zu erhalten. Gruppiere nach `hostname`, um Besuche je Host zu zählen.

## Vor dem Teilen der CSV

Die Datenbank bleibt im Browser. Die CSV enthält vollständige Adressen mit möglicherweise privaten Suchbegriffen, Links oder Kontodaten. Prüfe `url` und `title` im [CSV-Editor](../csv-editor/) vor dem Teilen. Text, der als Tabellenformel verstanden werden könnte, erhält einen vorangestellten Apostroph.
