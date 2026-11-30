## Aus einem Markdown- oder HTML-Manuskript ein E-Book machen

Füge einen Entwurf in Markdown oder HTML ein oder öffne eine UTF-8-Datei mit der Endung `.md`, `.markdown`, `.html` oder `.htm`. Titel, Autor und Sprache kannst du bei Bedarf angeben. Wähle **In EPUB umwandeln** und lade das Buch herunter. Dein Manuskript bleibt während der Umwandlung auf deinem Gerät.

## Überschriften und Buchmetadaten nutzen

Der Konverter betrachtet die Überschriften in der Hauptstruktur des Manuskripts. Jede Überschrift auf der höchsten dort verwendeten Ebene beginnt ein Kapitel. Zwei Markdown-Überschriften mit `#` ergeben zum Beispiel zwei Kapitel. Untergeordnete Überschriften mit `##` bleiben in diesen Kapiteln. Text vor der ersten Kapitelüberschrift wird übernommen. Über das Inhaltsverzeichnis im EPUB gelangen Leser direkt zum gewünschten Kapitel.

Wenn das Titelfeld leer bleibt, übernimmt der Konverter den HTML-Titel oder die erste Überschrift. Gib die Buchsprache als Sprachcode ein, etwa `en` oder `zh-CN`. Ein HTML-Dokument kann die Sprache auch über das Attribut `lang` angeben.

## Welche Inhalte übernimmt das EPUB?

Das EPUB verwendet einen flexiblen Textfluss, der sich an Bildschirmgröße und eingestellte Schriftgröße anpasst. Übliche Textformatierungen, Listen, Tabellen, Codeblöcke, Links zu vorhandenen Überschriften und unterstützte eingebettete Bilder bleiben erhalten. Verlinkte Bilder auf der Festplatte oder im Web, eigene Stile, Skripte und Multimedia werden nicht übernommen. Bei weggelassenen Bildern bleibt vorhandener Alternativtext erhalten.

Öffne das Buch im [EPUB-Reader](/de/tools/epub-reader/), um Kapitelreihenfolge und Layout zu prüfen. Prüfe die Struktur des Buches vor dem Teilen mit dem [EPUB-Validator](/de/tools/epub-validator/).
