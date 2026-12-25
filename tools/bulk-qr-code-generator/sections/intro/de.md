## QR-Codes aus einer Liste oder Tabelle erstellen

Füge pro Zeile einen Link, eine Ticketnummer oder eine Inventarnummer ein. Wenn du die Dateinamen selbst festlegen möchtest, kopiere in Excel oder Google Tabellen zwei Spalten zusammen. In die erste Spalte gehört der Dateiname, in die zweite der Inhalt, der beim Scannen erscheinen soll. Lass die Kopfzeile weg. Der Tabulator zwischen den beiden Zellen trennt den Namen vom Wert.

Stehen in der ersten Zeile zum Beispiel `Desk 7` und `https://example.org/7`, heißt die erste PNG-Datei `001-Desk 7.png`. Beim Scannen erhältst du nur die URL. Wenn du nur eine Spalte mit Werten einfügst, erhalten die Dateien fortlaufende Nummern wie `001.png`. Die Nummerierung unterscheidet auch Dateien mit demselben Namen. Der Generator überspringt Leerzeilen und ersetzt problematische Zeichen in Dateinamen.

## Soll ich PNG oder SVG wählen?

PNG-Bilder sind 768 × 768 Pixel groß und eignen sich gut für Dokumente und Präsentationsfolien. Mit SVG kannst du die Größe der QR-Codes für den Druck anpassen, ohne dass die Kanten unscharf werden. Lass den weißen Rand um jeden Code als Ruhezone stehen. Für einen druckfertigen Bogen mit Beschriftungen nutze [Barcode- und QR-Code-Etiketten in Serie erstellen](/de/tools/bulk-barcode-label-generator/).

## QR-Codes vor der Weitergabe prüfen

Die QR-Codes sind statisch. Dein Browser kodiert den eingegebenen Text direkt, ohne Links zu öffnen oder Weiterleitungen einzurichten. Wenn du die kodierte Adresse ändern möchtest, musst du ein neues Bild erstellen. Wer das Bild hat, kann den Inhalt auslesen.

Um den Speicherbedarf zu begrenzen, verarbeitet der Generator bis zu 500 Zeilen auf einmal. Jeder Wert muss in einer einzigen Zeile stehen und darf keine Tabulatoren enthalten. Bei der Fehlerkorrekturstufe M liegt die Grenze bei 2.331 Bytes pro Code. Zeichen außerhalb des ASCII-Zeichensatzes können in UTF-8 jeweils mehrere Bytes belegen. Kürzere Werte ergeben weniger dichte QR-Codes. Teste vor dem Druck der gesamten Serie einige Bilder in der vorgesehenen Druckgröße mit dem [QR-Code-Reader](/de/tools/qr-code-reader/).
