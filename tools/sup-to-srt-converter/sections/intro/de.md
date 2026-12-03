## Blu-ray-Untertitel von SUP oder PGS mit OCR in SRT umwandeln

1. Öffne eine separate `.sup`- oder `.pgs`-Datei, die aus einer Blu-ray-Untertitelspur exportiert wurde. Das Tool liest die Bilder und Zeitstempel auf deinem Gerät.
2. Stelle die Sprache des Textes in den Bildern ein und wähle **Text erkennen**. Der Browser lädt das OCR-Modul und die Sprachdaten und verarbeitet die Bilder dann lokal.
3. Verwende **Zurück**, **Weiter** oder **Zum Untertitel springen**, um die Bilder zu prüfen und den Text zu korrigieren. Mit **SRT herunterladen** speicherst du die geprüften Untertitel mit den ursprünglichen Zeitstempeln.

## Warum brauchen PGS-Untertitel eine Texterkennung?

PGS speichert jeden Untertitel als Bitmap. Die Wörter sind im Bild sichtbar. Damit sie als Text in einer SRT-Datei stehen können, liest OCR die Schriftzeichen aus jedem Bild aus. Prüfe Rechtschreibung, Zeichensetzung und Zeilenumbrüche, besonders bei verzierter Schrift, Schildern und dem Abspann. Wenn die Texterkennung einen Untertitel übersieht, kannst du den Text selbst eingeben. Ein weiterer OCR-Durchlauf füllt leere Einträge und behält vorhandenen Text bei.

## Wie werden die Zeitstempel der Untertitel übernommen?

Für die SRT-Datei übernimmt das Tool die Zeitpunkte aus der Quelle, zu denen ein Untertitel ein- und ausgeblendet wird, und speichert sie mit Millisekundengenauigkeit. Wenn ein Bild beispielsweise von `00:00:01,023` bis `00:00:03,017` angezeigt wird, gilt dasselbe Intervall in der heruntergeladenen SRT-Datei. Untertitel ohne Text oder Endzeit werden übersprungen. SRT speichert Text und Zeitstempel. Bildposition, Farben und Schriftstile entfallen beim Export.
