## Zwei JSON-Sprachdateien vergleichen

Füge den Originaltext in das Feld für die Ausgangssprache und den übersetzten Text in das Übersetzungsfeld ein oder öffne zwei UTF-8-JSON-Dateien. Auf kleinen Bildschirmen steht die Ausgangssprache zuerst. Der Bericht wird beim Bearbeiten aktualisiert. Wähle eine Kategorie, um die Liste einzugrenzen, und kopiere dann alle passenden Ergebnisse, auch die außerhalb der sichtbaren Zeilen. Beide Dateien bleiben in deinem Browser.

## Fehlende Übersetzungsschlüssel finden

Enthält die Ausgangssprache `{"menu":{"save":"Save"}}` und die Übersetzung `{"menu":{}}`, lautet der fehlende Pfad `$["menu"]["save"]`. Ein Schlüssel namens `menu.save` erscheint als `$["menu.save"]`. Groß- und Kleinschreibung sind wichtig. Arrays verwenden Indizes ab null. Fehlt eine ganze Gruppe, führt der Bericht sie einmal auf.

Ein zusätzlicher Schlüssel kommt nur in der Übersetzung vor. Eine leere Übersetzung ist eine leere oder nur aus Leerzeichen bestehende Zeichenfolge, wenn die Ausgangssprache Text enthält. Wird eine Zeichenfolge durch eine Zahl, ein Objekt, ein Array oder `null` ersetzt, ändert sich ihr Typ. Doppelte Schlüssel im selben Objekt müssen vor dem Vergleich korrigiert werden.

## Platzhalter in übersetzten Meldungen prüfen

Wird `Hello, {{name}}!` zu `Bonjour, {{nom}} !` geändert, ändert sich auch die Variable, nach der die Anwendung sucht. Die Prüfung vergleicht einfache Platzhalter wie `{{name}}`, `{count}` und `{0}`. Sie dürfen verschoben werden, aber ihre Namen, die Art der Klammern und die Anzahl der Vorkommen müssen übereinstimmen.

Gewöhnliche Änderungen am Wortlaut werden ignoriert. Prüfe Grammatik, Pluralregeln und komplexe ICU-Nachrichten separat. Für einen vollständigen Wertevergleich nutze [JSON Diff Path](/de/tools/json-diff-path/). Für zweisprachige Übersetzungsdateien nutze die [XLIFF- / PO-Übersetzungsprüfung](/de/tools/xliff-po-translation-checker/).
