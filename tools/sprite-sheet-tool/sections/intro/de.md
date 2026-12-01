## PNG-Sprites in einen Texturatlas packen

Öffne **Sprites packen** und füge einzelne statische PNG-Bilder hinzu. Die Sprites können unterschiedlich groß sein. Das Werkzeug ordnet sie dicht beieinander an und erhält ihre ursprünglichen Pixelmaße, ihre Transparenz und ihre Ausrichtung. Gib unter **Sprite-Abstand (px)** den Zwischenraum für benachbarte Sprites an. Prüfe danach die Atlasvorschau und die Abmessungen.

## Ein Sprite-Sheet nach Raster oder Koordinaten aufteilen

Öffne **Sheet aufteilen** und wähle einen PNG-Atlas. Verwende für gleich große Zellen **Raster** und gib die Anzahl der Zeilen und Spalten ein. Berücksichtige Zellenabstände und Außenränder, die bereits im Bild vorhanden sind. Prüfe die angezeigten Umrisse der Ausschnitte vor dem Speichern. Wechsle bei unregelmäßigen Anordnungen zu **Atlas-JSON** und füge die passenden Koordinaten aus einer JSON-Datei hinzu, etwa aus einem Export dieses Werkzeugs. Das unterstützte JSON-Hash-Format beschreibt ungedrehte und unbeschnittene Sprites.

## Den Atlas oder die extrahierten PNGs speichern

Mit **Atlas als ZIP herunterladen** erhältst du den PNG-Atlas zusammen mit seiner JSON-Datei. Darin stehen Koordinaten und Abmessungen in Pixeln, damit eine kompatible Spiel-Engine jedes Sprite anhand seines Namens finden kann. **Sprites als ZIP herunterladen** speichert pro Ausschnitt ein PNG. Die Namen stammen aus der JSON-Datei oder folgen der Lesereihenfolge im Raster. Die Werkzeuge verarbeiten statische Sprite-Sheets direkt im Browser.
