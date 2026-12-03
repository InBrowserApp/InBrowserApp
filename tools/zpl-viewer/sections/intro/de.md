## ZPL-Versandetiketten vor dem Drucken prüfen

ZPL (Zebra Programming Language) beschreibt Texte, Barcodes und Grafiken für den Thermodrucker. Öffne eine `.zpl`- oder `.txt`-Datei aus einem Versand- oder Lagersystem oder füge den Code direkt ein. Wähle **Beispiel laden**, um ein Versandetikett im Format 4 × 6 Zoll auszuprobieren. Dateien und Etiketten werden im Browser verarbeitet.

## Etikettengröße und Drucker-DPI abstimmen

Gib Breite und Höhe der Etikettenrolle in Zoll oder Millimetern ein, wähle die Druckerauflösung und anschließend **Etiketten anzeigen**. Ein Etikett mit 4 × 6 Zoll umfasst bei 203 DPI beispielsweise 812 × 1.218 Druckpunkte. ZPL-Positionen werden in Punkten angegeben; derselbe Code kann bei 300 DPI daher eine andere Fläche beanspruchen.

Prüfe, ob Barcodes und Texte in den weißen Etikettenbereich passen. Reicht der Inhalt bis an den Rand, prüfe das gewählte Medienformat und die Druckerauflösung sowie Befehle wie `^FO` (Feldursprung), `^PW` (Druckbreite) und `^LL` (Etikettenlänge). Etiketten mit nur auf dem Drucker gespeicherten Schriften, Grafiken oder Formaten können in der Vorschau anders aussehen.

## ZPL in ein PDF in Etikettengröße konvertieren

Wähle nach der Prüfung **PDF herunterladen**. Das PDF enthält ein Etikett pro Seite mit den eingegebenen physischen Maßen. Wähle beim Drucken **Tatsächliche Größe** oder **100 %**, damit diese Maße erhalten bleiben. Enthält die Datei mehrere Etiketten, prüfe vor dem Download jedes einzelne mit den Vorschau-Steuerelementen.
