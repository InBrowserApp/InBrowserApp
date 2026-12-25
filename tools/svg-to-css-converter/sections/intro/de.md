## Ein SVG als CSS-Hintergrund verwenden

Füge ein `<svg>`-Element ein, wähle `background-image` und kopiere die Deklaration in eine CSS-Regel. Der Konverter ergänzt den SVG-Namensraum, wenn das Wurzelelement keinen enthält. Die Vorschau zeigt das Ausgangsbild, bevor deine Seite Größen- oder Maskeneinstellungen anwendet.

Probiere das Beispiel auf einer Schaltfläche aus. Setze `background-repeat: no-repeat;`, `background-position: center;` und `background-size: 24px 24px;`, um ein einzelnes zentriertes Symbol anzuzeigen. Behalte die `viewBox` des SVG bei, damit es wie vorgesehen skaliert.

## Warum enthält die Daten-URL %23?

Eine Daten-URL bettet das Bild in das Stylesheet ein. Der Teil nach `data:image/svg+xml,` ist prozentkodiertes UTF-8. Ein wörtliches `#` beginnt ein URL-Fragment, daher wird eine Farbe wie `#2563eb` zu `%232563eb`. Auch Anführungszeichen und Zeilenumbrüche werden kodiert. Wähle **Daten-URL**, wenn du nur die URL ohne CSS-Eigenschaft oder `url()`-Umschließung benötigst.

## Die Symbolfarbe mit einer Maske ändern

Ein als Hintergrund geladenes SVG ist ein separates Bild und übernimmt die umgebende Textfarbe nicht. Kopiere für ein einfarbiges Symbol `mask-image` auf ein Element mit Breite und Höhe. Ergänze `background-color: currentColor;`, `mask-size: contain;` und `mask-repeat: no-repeat;`. Undurchsichtige Bereiche zeigen die Elementfarbe, transparente Bereiche verbergen sie.

Kleine, eigenständige Symbole eignen sich am besten. Externe Schriftarten und verlinkte Bilder sind im Bildmodus möglicherweise nicht verfügbar. Die Kodierung entfernt keine Skripte und macht nicht vertrauenswürdiges SVG nicht sicher für das Einfügen in HTML. Mit dem [SVG-Optimierer](/de/tools/svg-optimizer/) kannst du die Quelldatei verkleinern; für eine Base64-Datei-URL nutze den [Datei-zu-Daten-URI-Konverter](/de/tools/file-to-data-uri-converter/).
