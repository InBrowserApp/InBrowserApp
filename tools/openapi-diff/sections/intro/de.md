## Zwei OpenAPI-Spezifikationen vergleichen

Öffne unter **Ausgangsspezifikation** die frühere Version und unter **Neue Spezifikation** die neuere Version. Du kannst den Inhalt auch direkt einfügen. Wähle anschließend **Spezifikationen vergleichen**. Du kannst OpenAPI-Dokumente in YAML und JSON kombinieren. Wenn sie in der falschen Reihenfolge stehen, wähle **Versionen tauschen**. Beide Dokumente werden in deinem Browser verarbeitet.

## Eine Änderung im Zusammenhang prüfen

Wähle **Beispielpaar laden** und starte den Vergleich. Das Beispiel fügt `POST /books` hinzu und ändert das wiederverwendbare Schema `Book`. Filtere nach **Hinzugefügt**, **Entfernt** oder **Geändert** oder suche nach dem Namen eines Endpunkts oder einer Komponente. Öffne einen Eintrag, um die Werte nebeneinander zu vergleichen.

## Strukturelle Unterschiede verstehen

Der Vergleich ignoriert Leerraum und die Reihenfolge der Schlüssel in Objekten. Die Reihenfolge der Listeneinträge bleibt erhalten. Änderungen an Beschreibungen oder Beispielen erscheinen neben Änderungen am API-Vertrag. Änderungen an einem gemeinsam genutzten Schema stehen unter **Komponenten**. Prüfe die Operationen, die das Schema verwenden, um die Auswirkungen auf API-Clients einzuschätzen.
