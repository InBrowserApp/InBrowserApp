## Ein Bild schärfen

Wähle ein PNG-, JPEG- oder WebP-Einzelbild. Beginne bei 100 % und vergleiche Original und geschärfte Ansicht. Wähle **Tatsächliche Größe**, um feine Schrift, Haare oder Texturen zu prüfen. Scrolle durch große Fotos. Die angepasste Vorschau kann kleine Änderungen verbergen.

Probiere bei einem leicht unscharfen Scan zuerst 50 %. Erhöhe die Stärke, bis die Striche deutlich wirken. Entstehen helle Säume neben dunklen Buchstaben, reduziere sie. Jede Anpassung beginnt bei den Originalpixeln. Der Download verwendet immer die gewählte Stärke, auch während du das Original vergleichst.

## Was bewirkt eine Unscharfmaske?

Eine Unscharfmaske zieht eine weichgezeichnete Kopie vom Original ab und addiert einen Anteil der Differenz zu jedem Farbkanal. Hier verwendet die weichgezeichnete Kopie eine gewichtete 3 × 3-Nachbarschaft. Bei 100 % wird aus einem Kanalwert von 120 mit lokalem Mittelwert 110 der Wert 130. Bei 50 % wird daraus 125. Gleichmäßige Bereiche bleiben unverändert.

Schärfen erhöht den lokalen Kontrast. Es kann auch Rauschen und JPEG-Artefakte verstärken. Details, die durch starke Bewegungsunschärfe oder falschen Fokus verloren gingen, lassen sich nicht zurückholen. Für die gesamte Helligkeit oder den Kontrast nutze [Helligkeit und Kontrast](/de/tools/image-brightness-contrast/).

## Was wird gespeichert?

Das PNG behält die dekodierten Abmessungen und die Transparenz. Transparente Nachbarpixel tragen weniger zum lokalen Mittel bei, damit verborgene Farben nicht in Kanten auslaufen. Der Browser erstellt eine neue Datei ohne die Metadaten der Quelle. Das Limit liegt bei 12 Megapixeln und 8192 Pixeln pro Seite. Für eine kleinere Ausgabe [ändere die Bildgröße](/de/tools/image-resizer/) vor dem Schärfen.
