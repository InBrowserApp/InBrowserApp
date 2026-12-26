## So erstellst du einen Windows-Mauszeiger aus einem PNG

Wähle ein PNG mit transparentem Hintergrund. Beginne für einen Standardzeiger mit 32 × 32 Pixeln oder probiere für ein größeres Design 48 oder 64 Pixel. Der Konverter zentriert das gesamte Bild in einem Quadrat und ergänzt die kürzere Seite um transparente Ränder. Wirkt der Zeiger zu klein, [entferne zuerst leere Ränder](../transparent-image-trimmer/).

Wähle in der vergrößerten Vorschau die Pfeilspitze oder die Mitte eines Fadenkreuzes. Bewege die Maus über den Testbereich, um die Ausrichtung zu prüfen, und lade dann die statische `.cur`-Datei herunter. Das Bild bleibt in deinem Browser.

## Wo sollte der Klickpunkt liegen?

Der Klickpunkt ist das einzelne Pixel, das Windows für Klicks verwendet. Die Koordinaten beginnen oben links bei (0, 0). X steigt nach rechts, Y nach unten. Liegt eine Pfeilspitze beispielsweise vier Pixel vom linken und zwei Pixel vom oberen Rand entfernt, setze X auf 4 und Y auf 2. Bei einem Cursor mit 32 × 32 Pixeln reicht jede Koordinate von 0 bis 31.

## So verwendest du eine CUR-Datei in Windows

Speichere die Datei an einem dauerhaften Ort. Drücke **Win + R**, gib `main.cpl` ein und öffne die Registerkarte **Zeiger**. Wähle eine Rolle wie **Normale Auswahl**, klicke auf **Durchsuchen**, öffne deine CUR-Datei und klicke auf **Übernehmen**. Windows kann den Zeiger entsprechend den Anzeige- und Barrierefreiheitseinstellungen skalieren.

Durch das Umbenennen einer PNG- oder ICO-Datei entsteht kein Klickpunkt. Verwende den [ICO-Konverter](../image-to-ico/) für Anwendungssymbole. Animierte Zeiger verwenden das andere Format ANI.
