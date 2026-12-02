## So füllst du eine Word-Vorlage mit CSV-Daten aus

Gib an der gewünschten Stelle im Word-Dokument einen Platzhalter wie `{{Name}}` ein. Verwende `Name` als Spaltenüberschrift in deiner CSV-Datei und trage für jede Person einen Wert in einer eigenen Zeile ein. Wähle **Word-Vorlage** und **CSV-Daten** aus. Klicke dann auf **Word-Dateien erstellen** und anschließend auf **ZIP herunterladen**.

Schreibe zum Beispiel `Herzlichen Glückwunsch, {{Name}}!` in eine Urkundenvorlage. Eine CSV-Datei mit der Spaltenüberschrift `Name` und je einer Zeile für `Alex` und `Mina` ergibt zwei Word-Dateien mit dem jeweiligen Namen. Die Dateien werden in der Reihenfolge der CSV-Zeilen nummeriert.

## Vorlage und Daten vorbereiten

Speichere die Vorlage als unverschlüsselte DOCX-Datei. Textplatzhalter können in Absätzen, Tabellen, Kopf- und Fußzeilen stehen. Der eingefügte Text übernimmt die Formatierung des jeweiligen Platzhalters. Du kannst sie also vorab in Word festlegen.

Verwende die erste CSV-Zeile für eindeutige Spaltennamen. Achte darauf, dass die Namen mit den Platzhaltern übereinstimmen, einschließlich Groß- und Kleinschreibung sowie Leerzeichen in Namen wie `{{First name}}`. Zusätzliche Spalten können in der CSV-Datei bleiben. Leere Zellen ergeben leeren Text. Speichere Tabellen als UTF-8-CSV-Datei, damit Buchstaben mit Akzenten und Zeichen aus anderen Schriftsystemen erhalten bleiben. Textwerte wie `00123` behalten ihre führenden Nullen.

## Ausgefüllte Word-Dateien öffnen und prüfen

Entpacke die ZIP-Datei und prüfe eines der erstellten DOCX-Dokumente, bevor du die übrigen verschickst. Vorlage, Daten und erstellte Dateien bleiben in deinem Browser. Öffne eine Datei im [Betrachter für Microsoft Word](../microsoft-word-viewer/). Mit [Word-Dokumente vergleichen](../compare-word-documents/) kannst du den Wortlaut zweier Dateien abgleichen.
