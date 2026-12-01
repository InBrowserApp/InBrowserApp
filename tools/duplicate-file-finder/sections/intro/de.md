## Doppelte Dateien in einem Ordner finden

Wähle **Ordner auswählen**, um einen Ordner und seine Unterordner zu durchsuchen. Probiere es mit Downloads, exportierten Fotos oder einem alten Backup. Der Bericht gruppiert Dateien mit identischem Inhalt und zeigt den Pfad jeder Kopie. Mit **Pfade kopieren** kannst du die Liste jeder Gruppe speichern, während du die Dateien im Dateimanager prüfst. Die Suche läuft im Browser; die Dateien bleiben auf deinem Gerät.

## Wie werden Dateiduplikate erkannt?

Dateien gleicher Größe kommen als Duplikate infrage. Das Werkzeug liest jede davon in Abschnitten und vergleicht ihre SHA-256-Prüfsumme mit denen der anderen Dateien gleicher Größe. `Downloads/photos/beach.jpg` und `Downloads/backup/beach-copy.jpg` erscheinen beispielsweise in derselben Gruppe, wenn ihre Bytes identisch sind. Ein verkleinertes Foto, ein bearbeitetes Dokument oder eine Datei mit lediglich gleichem Namen kann andere Inhalte haben.

## Was bedeutet die Größe zusätzlicher Kopien?

Das Werkzeug zählt Dateien, die du entfernen könntest, wenn du pro Gruppe eine Kopie behältst. Eine Gruppe mit drei Kopien einer 4 MiB großen Datei enthält zwei zusätzliche Kopien mit insgesamt 8 MiB. Gruppen mit dem größten zusätzlichen Speicherbedarf stehen oben. Wähle anhand der Nutzung den Pfad, den du behalten möchtest. Verschieben und Löschen erfolgen im Dateimanager.
