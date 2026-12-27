## Eine RIS-Datei in Excel öffnen

Exportiere die Literaturangaben aus einer Fachdatenbank oder einer Literaturverwaltung wie Zotero oder EndNote. Wähle RIS und nimm Abstracts und Schlagwörter mit, wenn du sie für die Sichtung brauchst. Lege die UTF-8-Datei hier ab, prüfe die Vorschau und lade die CSV herunter. Importiere sie in Excel oder Google Tabellen mit Komma als Trennzeichen. Wähle für Kennungen und Datumsangaben das Textformat, damit führende Nullen und die ursprüngliche Schreibweise erhalten bleiben.

Jede Quelle erhält eine Zeile. Auch Dubletten bleiben erhalten. Die Umwandlung erfolgt lokal und ergänzt keine fehlenden Metadaten aus dem Internet. Die Datei darf höchstens 10 MiB groß sein, die Tabelle höchstens eine Million Zellen enthalten.

## Was bedeuten die Spaltenüberschriften?

Die CSV übernimmt die zweistelligen RIS-Feldkürzel. Jeder Eintrag beginnt mit `TY` (Typ) und endet mit `ER`. Die Endmarkierung erhält keine Spalte. Häufige Felder sind `TI` für den Titel, `AU` für den Autor, `PY` für das Erscheinungsdatum, `DO` für die DOI, `AB` für das Abstract und `KW` für Schlagwörter.

Aus zwei `AU`-Zeilen mit **Lee, Kim** und **Costa, Ana** wird eine Zelle mit **Lee, Kim | Costa, Ana**. Fortsetzungszeilen werden mit Leerzeichen verbunden. Fehlende Werte bleiben leer. Alternative Kürzel wie `TI` und `T1` bleiben in getrennten Spalten, auch wenn die Vorschau beide als Titel anzeigt. Ein vorangestellter Apostroph schützt Text, den Tabellenprogramme als Formel lesen könnten.

## Literatur für eine Übersichtsarbeit sichten

Sortiere nach Jahr oder ergänze Spalten für die Auswahl und deine Notizen. Bewahre die ursprüngliche RIS-Datei auf. Für BibTeX oder formatierte Quellenangaben nutze den [Literaturkonverter](/de/tools/bibliography-converter/). Mit dem [Werkzeug für CSV-Dubletten](/de/tools/csv-duplicate-remover/) kannst du wiederholte DOIs prüfen.
