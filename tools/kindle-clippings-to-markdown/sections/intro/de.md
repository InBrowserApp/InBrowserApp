## Kindle-Markierungen und Notizen als Markdown exportieren

Wenn dein Kindle eine Datei `My Clippings.txt` speichert, verbinde ihn per USB und suche im Ordner documents. Kopiere die Datei auf deinen Computer und öffne sie hier. Der Dateiname kann je nach Gerätesprache variieren. Du kannst auch zunächst einige vollständige Einträge einfügen.

Wähle ein Buch oder behalte die Auswahl aller Bücher bei. Kopiere das Markdown in eine Notiz oder speichere die `.md`-Datei in einem Obsidian-Vault. Um das gerenderte Layout zu prüfen, füge das Ergebnis in die [Markdown-Vorschau](/de/tools/markdown-previewer/) ein.

## So werden Einträge gruppiert

Jeder Block beginnt mit der Buchzeile, gefolgt von einer Zeile mit Bindestrich, die gewöhnlich eine Position und ein Datum enthält. Zehn Gleichheitszeichen (`==========`) trennen die Einträge. Ein Auszug mit dem Titel `Field Notes (A. Reed)` und dem Text `Look for the tide line.` ergibt zum Beispiel die Überschrift `## Field Notes (A. Reed)`, die ursprünglichen Metadaten als Listeneintrag und das Zitat `> Look for the tide line.`.

Die vollständige Buchzeile einschließlich eines vorhandenen Autors bestimmt die Gruppe. Bücher erscheinen in der Reihenfolge ihres ersten Auftretens. Innerhalb jedes Buchs bleiben Dateireihenfolge, wiederholte Einträge und Lesezeichen ohne Text erhalten. Metadaten bleiben in ihrer ursprünglichen Sprache; nach einem Wechsel der Gerätesprache müssen Daten oder Positionsangaben nicht übersetzt werden.

## Warum eine Markierung fehlen kann

Prüfe zuerst die Quelldatei. Sie ist möglicherweise älter als deine neuesten Markierungen oder enthält einen Hinweis auf die Auszugsgrenze des Verlags. Der Konverter liest nur diese lokale Datei und kann fehlenden Text weder wiederherstellen noch dein Amazon-Konto synchronisieren. Ein als HTML exportiertes Notizbuch oder eine CSV-Tabelle hat ein anderes Format.

Fehlt einem Block der Titel oder die Metadatenzeile, prüfe die gemeldeten Blocknummern in der Originaldatei. Zähle nicht leere Blöcke ab 1. Markdown-Satzzeichen werden bei Bedarf maskiert, damit Text nicht als Formatierung erscheint. Prüfe private Notizen, bevor du eine Datei teilst oder [in PDF umwandelst](/de/tools/markdown-to-pdf-converter/).
