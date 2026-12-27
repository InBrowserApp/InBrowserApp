## Fotos nach Aufnahmedatum ordnen

Wähle JPEG-, HEIC-, PNG- oder TIFF-Fotos von einer oder mehreren Kameras. Wähle ein Datumsformat, prüfe die vorgeschlagenen Dateinamen und lade das ZIP herunter. Entpacke es in einen neuen Ordner und sortiere nach Dateinamen, um die Fotos in Aufnahmereihenfolge zu sehen. Deine Originaldateien bleiben erhalten.

Ein Foto namens `IMG_4081.JPG`, das am 5. März 2024 um 14:07:09 aufgenommen wurde, wird beispielsweise zu `2024-03-05_14-07-09.JPG`. Wenn du den Originalnamen behältst, entsteht `2024-03-05_14-07-09_IMG_4081.JPG`. Bei gleichen Namen ergänzt das Tool in Auswahlreihenfolge `_002`, `_003` und weitere Nummern. Lange Namen können gekürzt und unsichere Zeichen für das Entpacken ersetzt werden.

## Warum einige Fotos übersprungen werden

Das Tool liest das EXIF-Feld `DateTimeOriginal` so, wie die Kamera es aufgezeichnet hat, ohne Zeitzonen umzurechnen. Prüfe vor dem Zusammenführen von Sammlungen, ob die Kamerauhren übereinstimmen. Das Änderungsdatum einer Datei kann sich beim Kopieren oder Bearbeiten ändern und wird daher nie als Ersatz verwendet.

Screenshots, bearbeitete Bilder und Fotos aus Messenger-Apps haben oft keine vollständige Aufnahmezeit. Prüfe eine Datei im [EXIF-Betrachter](/de/tools/exif-viewer/) oder verwende das [Tool zum Umbenennen mehrerer Dateien](/de/tools/batch-file-renamer/), um Dateien ohne Datum zu nummerieren.

Das ZIP enthält die ursprünglichen Dateiinhalte einschließlich Standortdaten. Verwende vor dem Teilen den [Bildmetadaten-Entferner](/de/tools/image-metadata-cleaner/) für die umbenannten Kopien, wenn du diese Informationen entfernen möchtest.
