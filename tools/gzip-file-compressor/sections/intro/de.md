## So komprimierst du eine Datei zu .gz

Wähle eine Datei aus oder lege sie im gestrichelten Bereich ab. Die Komprimierung beginnt automatisch. Vergleiche die Größen und lade das Ergebnis herunter. Aus `access.log` wird zum Beispiel `access.log.gz`. Die Originaldatei bleibt unverändert.

Gzip ist verlustfrei. Beim Dekomprimieren wird jedes Byte wiederhergestellt, einschließlich Zeilenenden und ursprünglicher Textkodierung. Der Downloadname behält die ursprüngliche Dateiendung, aber dieses Tool speichert den ursprünglichen Dateinamen nicht im Gzip-Header. Öffne eine `.gz`-Datei mit dem [Archivbetrachter](/de/tools/archive-viewer/) oder führe `gunzip access.log.gz` in einem Terminal aus.

## Wann spart gzip Speicherplatz?

Protokolle, CSV-Exporte, JSON und Webdateien enthalten häufig wiederholten Text. Gzip verwendet DEFLATE, um wiederholte Folgen effizient zu kodieren. Wird eine 10 MB große CSV-Datei auf 2 MB komprimiert, sparst du 8 MB oder 80 %. Eine sehr kleine Datei kann größer werden, weil gzip einen Header und einen Trailer hinzufügt. JPEG-Bilder, Videos und ZIP-Archive sind bereits komprimiert und werden oft kaum kleiner.

Dateien werden lokal verarbeitet. Der Browser benötigt Platz für das komprimierte Ergebnis, sodass sehr große Dateien die verfügbaren Ressourcen deines Geräts überschreiten können.

## Gzip, ZIP oder TAR.GZ?

Verwende gzip, wenn ein Dienst eine einzelne `.gz`-Datei verlangt. Um mehrere Dateien mit ihren Namen und Ordnern zu teilen, verwende den [ZIP-Ersteller](/de/tools/zip-creator/). Für eine `.tar.gz`-Datei fasse die Dateien zuerst in einem TAR-Archiv zusammen und komprimiere dann diese `.tar`-Datei hier. Das Umbenennen einer ZIP-Datei in `.gz` konvertiert sie nicht.
