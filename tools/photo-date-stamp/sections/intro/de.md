## Datum auf Fotos einfügen

Wähle ein oder mehrere unbewegte JPEG-, PNG- oder WebP-Fotos. Die Vorschau verwendet das ursprüngliche Aufnahmedatum jedes Fotos, sofern vorhanden. Wähle Ecke, Textgröße und Farbe und entscheide, ob die Uhrzeit erscheinen soll. Wechsle zwischen den Fotos und prüfe, dass Gesichter und wichtige Details sichtbar bleiben.

Lade das ausgewählte Foto oder alle Bilder als ZIP herunter. Bei einer dreitägigen Reise kannst du beispielsweise das Kameradatum jedes Fotos behalten und denselben Stil anwenden. Für Scans einer Veranstaltung gib ein Datum ein und übernimm es für alle.

## Woher stammt das Datum?

Das Werkzeug liest das EXIF-Feld `DateTimeOriginal`. Eine Kameraangabe `2024:06:15 18:30:12` kann als **2024-06-15 18:30** erscheinen. Die Uhrzeit bleibt auf der Kamerauhr, auch wenn dein Browser in einer anderen Zeitzone ist. War die Kamerauhr falsch, ändere Datum oder Uhrzeit vor dem Export.

Messaging-Apps und Screenshots lassen das Aufnahmedatum oft weg. Das Änderungsdatum kann lediglich der Tag des Kopierens sein; deshalb bleiben fehlende Daten leer. Prüfe die ursprünglichen Metadaten mit dem [EXIF-Viewer](/de/tools/exif-viewer/).

## Was ändert sich in der heruntergeladenen Kopie?

Der Stempel wird Teil der Bildpixel. Das Original bleibt unverändert. Die Kopie behält angezeigte Maße und Ausrichtung. JPEG-Fotos werden erneut als JPEG kodiert, was die Qualität leicht verringern kann. PNG und WebP ergeben PNG-Kopien mit erhaltener Transparenz. Ursprüngliche Metadaten werden nicht kopiert. Für Namen, Urheberrechtshinweise oder Logos nutze das [Bildwasserzeichen-Werkzeug](/de/tools/image-watermark/).
