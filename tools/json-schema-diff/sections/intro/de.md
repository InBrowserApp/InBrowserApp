## JSON-Schema-Versionen vor einer API-Änderung vergleichen

Vergleiche zwei Versionen eines JSON-Schemas, um neue Pflichtfelder, geänderte Typen und hinzugefügte oder entfernte Enum-Werte zu finden. Füge beide Schemas ein oder öffne die zugehörigen JSON-Dateien. Der Vergleich läuft in deinem Browser.

## Änderungen anhand ihrer Position nachvollziehen

Füge die veröffentlichte Version unter **Vorher** und die geplante Version unter **Nachher** ein. Wähle danach **Schemas vergleichen**. **Beispiel laden** zeigt ein Schema für eine API-Antwort, in dem `name` zum Pflichtfeld wird, `id` von `integer` zu `string` wechselt und `archived` zum Enum `status` hinzukommt.

Das Ergebnis zeigt für jedes geänderte Schlüsselwort einen JSON Pointer. So verweist `/properties/id/type` auf die `type`-Deklaration von `id`. Nutze die Gruppen für Pflichtfelder, Typen oder Enum-Werte oder filtere nach einem Teil des Pointers. Wenn sich nur die Reihenfolge der Pflichtfelder, Typnamen oder Enum-Werte ändert, bleibt das Vergleichsergebnis unverändert.

## Auswirkungen auf deine API prüfen

Der Vergleich berücksichtigt deklarierte Eigenschaften, benannte Definitionen in `$defs` und `definitions` sowie die Schemas für Array-Elemente. Er zeigt auch direkte Änderungen an `$ref`. Wenn sich der Inhalt einer separat referenzierten Datei geändert hat, vergleiche die Versionen dieser Datei direkt.

Bei einem neuen Pflichtfeld lohnt sich ein Blick auf Nutzdaten, in denen dieses Feld fehlt. Wird ein Enum-Wert entfernt, prüfe Beispiele und Clients, die ihn noch senden. Der Bericht deckt die angezeigten Schlüsselwörter ab. Mit einem JSON-Schema-Validator und repräsentativen Nutzdaten kannst du prüfen, wie Schema und Validierungsregeln zusammenwirken.
