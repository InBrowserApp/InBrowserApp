## Ein Bild in ASCII-Kunst umwandeln

Wähle eine einzelne PNG-, JPEG- oder WebP-Datei oder probiere das Beispiel. Passe die Breite an den Ort an, an dem du den Text einfügen möchtest. Beginne mit 80 Zeichen für ein Terminal oder versuche 120 für ein detailreicheres Bild. Kopiere das Ergebnis oder lade eine reine Textdatei herunter.

Eine deutliche Silhouette vor einfachem Hintergrund funktioniert meist besser als eine unruhige Szene. Mit dem [Bildzuschneider](/de/tools/image-cropper/) kannst du Ablenkungen entfernen oder ein Gesicht hervorheben.

## So wird das Bild zu Text

Jedes Zeichen steht für die Helligkeit eines kleinen Bereichs. Auf hellem Hintergrund verwenden dunkle Bereiche dichte Zeichen wie `@` und `#`. Helle Bereiche verwenden Punkte oder Leerzeichen. Kehre die Zuordnung für hellen Text auf dunklem Hintergrund um. Transparente Bereiche verschmelzen mit dem gewählten Hintergrund.

Die meisten nichtproportionalen Zeichen sind höher als breit. Der Umrechner behandelt jede Zelle als doppelt so hoch wie breit. Ein quadratisches Bild mit 80 Zeichen Breite ergibt daher 40 Zeilen. Die Ausgabe ist auf 320 Zeilen begrenzt.

## Das Bild ausgerichtet halten

Verwende eine nichtproportionale Schrift und erhalte Leerzeichen und Zeilenumbrüche. Füge die Kunst für eine Markdown-README in einen abgegrenzten Codeblock ein. Wenn Zeilen umbrechen, reduziere die Breite. Die TXT-Datei enthält nur Zeichen und verwendet daher Farben und Schrift deines Editors.

Für große Buchstaben aus einem Text nutze den [ASCII-Art-Generator](/de/tools/ascii-art-generator/). Um geschriebene Wörter aus einem Bild zu extrahieren, verwende [Bild zu Text (OCR)](/de/tools/image-to-text-converter/).
