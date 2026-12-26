## URL-Liste in Browser-Lesezeichen umwandeln

Eine vollständige Webadresse pro Zeile einfügen oder eine UTF-8-Datei im Format TXT, CSV oder TSV öffnen. Bei einer einfachen Liste dient jede URL als Lesezeichentitel. Um Links zu benennen und in Ordnern zu organisieren, kopieren Sie eine Tabelle aus Excel oder Google Sheets einschließlich der Kopfzeile.

### CSV in Lesezeichen mit Ordnern umwandeln

Verwenden Sie die Spaltennamen `URL`, `Title` und `Folder` in beliebiger Reihenfolge. Nur `URL` ist erforderlich. Trennen Sie Spalten durch Kommas, Semikolons oder Tabulatoren. Setzen Sie in einer kommagetrennten Datei Titel mit Komma in doppelte Anführungszeichen.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Dadurch entsteht ein Ordner Work mit News und einem Unterordner Reading für den Guide. Trennen Sie Ordnernamen mit `/`; bis zu 20 Ebenen sind möglich. Lassen Sie den Ordner für ein Lesezeichen auf oberster Ebene leer. Gleiche Pfade verwenden denselben Ordner. Wiederholte URLs bleiben erhalten, sodass dieselbe Ressource in verschiedenen Ordnern erscheinen kann.

### Heruntergeladene HTML-Datei importieren

Prüfen Sie übersprungene Datensätze vor dem Download von `bookmarks.html`. Akzeptiert werden nur vollständige HTTP- und HTTPS-URLs ohne eingebettete Anmeldedaten. Die Vorschau zeigt bis zu 50 Lesezeichen. Der Download enthält alle akzeptierten Lesezeichen im Netscape Bookmarks HTML-Format.

Öffnen Sie in Chrome oder Edge auf dem Desktop den Lesezeichen- bzw. Favoritenmanager und wählen Sie den Import aus einer HTML-Datei. Öffnen Sie in Firefox „Lesezeichen verwalten“, dann „Importieren und Sichern“ und „Lesezeichen von HTML importieren“. Ein erneuter Import kann Duplikate erzeugen.

Um Adressen aus Notizen zu sammeln, [URLs aus Text extrahieren](/de/tools/url-extractor/). Prüfen Sie eine Tabelle vor dem Import im [CSV-Editor](/de/tools/csv-editor/).
