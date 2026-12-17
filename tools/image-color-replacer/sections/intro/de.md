## Eine Farbe im Bild ersetzen

Öffne ein PNG-, JPEG- oder WebP-Bild ohne Animation. Wähle in der Vorschau einen Pixel aus, um seine Originalfarbe zu übernehmen, oder gib einen sechsstelligen Hexcode ein. Lege die neue Farbe fest oder mache die passenden Pixel transparent. Vergleiche das Ergebnis mit dem Original, bevor du das PNG herunterlädst. Dein Bild bleibt im Browser.

Um ein orangefarbenes Logo blau zu färben, gib als Ausgangsfarbe `#FF8800` und als neue Farbe `#2563EB` ein. Bei einer Toleranz von null ändern sich nur Pixel mit exakt denselben RGB-Werten. Das gilt auch für weit voneinander entfernte Bildbereiche.

## Wie funktioniert die Toleranz?

Wenn ein JPEG an den Kanten leicht abweichende Farbtöne hat, erhöhe die Toleranz schrittweise. Der Regler legt den maximalen Farbabstand im RGB-Farbraum fest, angegeben in Prozent des Abstands zwischen Schwarz und Weiß. Bei 100 % werden alle sichtbaren Pixel erfasst. Da alle passenden Pixel dieselbe neue Farbe erhalten, können bei hoher Toleranz Schattierungen und Texturen verloren gehen.

## Eine einheitliche Farbe transparent machen

Wähle bei einem weißen Hintergrund Weiß und aktiviere „Transparent machen“. Dabei verschwinden auch weiße Details im Motiv. Für Fotos mit komplexem Hintergrund eignet sich das Werkzeug [Bildhintergrund entfernen](/de/tools/image-background-remover/).

Das Schachbrettmuster zeigt transparente Bereiche an und erscheint nicht im PNG. Beim Farbwechsel bleibt die Deckkraft jedes Pixels erhalten. Die Option „Transparent machen“ macht alle passenden Pixel vollständig transparent. Das PNG behält die ursprünglichen Pixelmaße und hat 8 Bit pro Kanal.
