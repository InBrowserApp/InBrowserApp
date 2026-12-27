## Chrome-Verlauf als CSV exportieren

Wählen Sie in Google Takeout Chrome aus und schließen Sie den Browserverlauf ein. Laden Sie das Archiv herunter und entpacken Sie es. Öffnen Sie hier die JSON-Datei mit dem Verlauf aus dem Chrome-Ordner. Sie heißt häufig `History.json`. Entscheidend ist das Array `Browser History`, der Dateiname kann abweichen. ZIP-Dateien, die Datenbank eines Chrome-Profils und Exporte aus „Meine Aktivitäten“ von Google werden nicht unterstützt.

Prüfen Sie die Vorschau und laden Sie die CSV herunter. Jeder Besuch erhält eine eigene Zeile in der ursprünglichen Reihenfolge, auch bei mehrfachen Aufrufen derselben Seite. Gruppieren Sie in Excel nach `hostname`, um Besuche zu zählen, oder sortieren Sie nach `visited_utc`, um die zeitliche Abfolge zu sehen. Die Verweildauer lässt sich daraus nicht ablesen.

## Was bedeuten die Spalten?

- `visited_utc` ergibt sich aus `time_usec`, der Anzahl der Mikrosekunden seit Beginn der Unix-Zeit. So wird aus `1704067200123456` der Zeitstempel `2024-01-01T00:00:00.123456Z`. Importieren Sie beide Spalten in Excel als Text, damit alle Stellen erhalten bleiben.
- `hostname` enthält auch Subdomains. Für `https://docs.example.org/guide` lautet der Wert `docs.example.org`. Ist kein Hostname erkennbar, bleibt die Zelle leer und der Eintrag zählt bei den verschiedenen Hostnamen nicht mit.
- `title` und `url` geben Seitentitel und Adresse an. In `page_transition` steht, wie Chrome den Aufruf erfasst hat, etwa als `LINK` oder `TYPED`. Fehlende Titel und Übergangstypen bleiben leer.

## Bleibt mein Verlauf privat?

Die Verarbeitung erfolgt lokal. Der Konverter ruft weder Seiten noch Favicons ab und lässt Client-IDs weg. Die UTF-8-Datei nutzt Kommas als Trennzeichen. Text, der als Formel erkannt werden könnte, erhält ein vorangestelltes Apostrophzeichen. Prüfen Sie vollständige URLs und Titel vor der Weitergabe auf Suchbegriffe, private Dokumentlinks und Kontodaten.

Für gespeicherte Favoriten gibt es [Lesezeichen in CSV umwandeln](/de/tools/bookmarks-to-csv-converter/). Im [CSV-Editor](/de/tools/csv-editor/) können Sie vor der Weitergabe Zeilen filtern.
