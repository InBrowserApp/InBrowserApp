## So prüfst du, ob Schriftarten in einem PDF eingebettet sind

Wähle ein PDF aus, um seine Schriftressourcen anzuzeigen. Prüfe zuerst Einträge mit **Nicht eingebettet**. Wenn deine Druckerei eingebettete Schriften benötigt, öffne das Quelldokument, wähle eine Schrift, die das Einbetten erlaubt, und exportiere das PDF erneut mit aktivierter Schrifteinbettung. Prüfe die neue Datei vor dem Versand.

Suche nach Schriftnamen, um den Bericht einzugrenzen. Beim Kopieren werden alle Treffer berücksichtigt, auch die außerhalb der sichtbaren Liste. Die Seitenzählung beginnt einschließlich Deckblatt bei 1. Verschiedene Schriftressourcen können denselben Namen und einen unterschiedlichen Einbettungsstatus haben.

## Was bedeuten die Schriftdetails?

- **Eingebettet** bedeutet, dass das PDF einen Schriftprogramm-Stream oder bei einer Type-3-Schrift Glyphendefinitionen enthält. Es garantiert nicht, dass jede Glyphe funktioniert. Auch eine Standardschrift wie Helvetica kann ohne Einbettung durch eine andere Schrift ersetzt werden.
- Ein **Präfix der Schriftteilmenge** wie `ABCDEF+` in `ABCDEF+MyFont` deutet darauf hin, dass beim Export nur ausgewählte Glyphen aufgenommen wurden. Eine Schriftteilmenge kann eingebettet sein. Der Name allein belegt nicht, welche Glyphen enthalten sind.
- **ToUnicode** bezeichnet eine explizite Zuordnung von Zeichencodes zu Unicode-Text. Ohne sie kann das Kopieren über andere Kodierungen dennoch funktionieren. Prüfe das Ergebnis durch [Textextraktion](../pdf-text-extractor/).

## Warum kann die Liste von der gedruckten Seite abweichen?

Die Prüfung verfolgt Seitenressourcen und verschachtelte Form XObjects. Eine gemeinsam genutzte Ressource kann auf Seiten aufgeführt werden, auf denen sie nie gezeichnet wird. Darstellungsformen von Anmerkungen und Muster werden nicht durchsucht. Gescannte Seiten und in Pfade umgewandelte Buchstaben enthalten möglicherweise gar keine Schriftressourcen.

Prüfe Beschnittmaße mit dem [PDF-Beschnittprüfer](../pdf-bleed-checker/) oder [validiere PDF/A](../validate-pdfa/) für Archivierungsanforderungen. Eine Schriftliste allein bestätigt weder Druckreife noch Konformität.
