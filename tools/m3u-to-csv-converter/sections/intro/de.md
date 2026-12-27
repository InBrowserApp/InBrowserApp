## Wiedergabeliste in eine Tabelle umwandeln

Öffne eine UTF-8-Datei im Format M3U oder M3U8, um die ersten zehn Einträge zu prüfen. Lade die CSV herunter, um Titel nach Dauer zu sortieren, doppelte Pfade zu prüfen oder Kanalgruppen in Excel oder LibreOffice zu vergleichen. Jede nicht leere Zeile ohne `#` am Anfang liefert einen Speicherort. Reihenfolge und Wiederholungen bleiben erhalten.

Folgt beispielsweise auf `#EXTINF:183,Evening walk` die Zeile `Music/walk.flac`, enthält der Datensatz den Titel Evening walk, diesen relativen Pfad und 183 Sekunden Dauer. Ein einfacher Pfad ohne Metadaten lässt Titel und Dauer leer. Nutze den [M3U-Pfadkonverter](/de/tools/m3u-path-converter/), um Ordnernamen nach dem Verschieben zu ändern.

## Welche IPTV-Felder sind enthalten?

Die CSV hat sieben Spalten. Auf `title`, `location`, `group` und `duration_seconds` folgen `tvg-id`, `tvg-name` und `tvg-logo`. Titel dürfen Kommas enthalten. Eine negative Dauer wie `-1` bedeutet unbekannte Länge und lässt die Dauer leer. Logo-URLs werden als Text exportiert.

Der Konverter liest `group-title` eines Eintrags und unterstützt `#EXTGRP` für eine Folge von Kanälen. Eine leere Gruppenanweisung oder ein expliziter Gruppentitel beendet die vorherige Gruppe. Playeroptionen und andere Kommentare entfallen. Ein HLS-Manifest mit `#EXT-X-`-Anweisungen beschreibt einen Stream und kann hier nicht umgewandelt werden. Ein Kanal in einer normalen Liste kann dennoch auf eine HLS-URL zeigen.

## CSV in Excel öffnen

Importiere die CSV als UTF-8 mit Komma als Trennzeichen. Stelle ID- und Pfadspalten auf Text, um führende Nullen zu erhalten und automatische Umwandlungen zu vermeiden. Formelähnliche Zellen werden mit einem Apostroph geschützt. Prüfe private Pfade und Zugriffstoken vor dem Teilen. Dateien bleiben im Browser und Medienadressen werden nicht aufgerufen.

Nutze den [CSV-Editor](/de/tools/csv-editor/) zum Entfernen vertraulicher Spalten oder den [CSV-zu-XLSX-Konverter](/de/tools/csv-to-xlsx-converter/) zum Erstellen einer Arbeitsmappe.
