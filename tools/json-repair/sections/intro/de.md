## Ungültiges JSON reparieren

Füge den Text ein oder öffne eine UTF-8-Datei und wähle **JSON reparieren**. Vergleiche das Ergebnis mit deiner Eingabe. Aktiviere **Änderungen anzeigen**, um Ergänzungen unterstrichen und Entfernungen durchgestrichen zu sehen. **JSON kopieren** und **JSON herunterladen** verwenden immer das bereinigte Ergebnis, auch wenn der Vergleich sichtbar ist. Die Reparatur läuft lokal in deinem Browser.

## Welche JSON-Fehler lassen sich reparieren?

Beispielsweise wird `{name: 'Ada', active: True,}` zu `{"name": "Ada", "active": true}`. Das Tool setzt Schlüssel und Zeichenfolgen in doppelte Anführungszeichen, wandelt den booleschen Wert um und entfernt das letzte Komma. Es kann auch Kommentare und Markdown-Codebegrenzungen entfernen, fehlende Kommas einfügen und manche unvollständigen Arrays oder Objekte schließen.

Endet eine API-Antwort mitten in einem Array, kann eine schließende Klammer sie wieder gültig machen. Fehlende Datensätze lassen sich dadurch nicht wiederherstellen. Prüfe vor dem Import das letzte Element anhand der Quelle. Wenn eine Zeilen- und Spaltennummer angezeigt wird, prüfe diese Stelle und den vorhergehenden Wert im Original und versuche es erneut.

## Verändert die Reparatur meine Daten?

Gültiges JSON bleibt unverändert. Eine Zahl wie `9007199254740993` behält ihre Ziffern, weil das Tool den Text zurückgibt, statt ihn aus JavaScript-Zahlen neu aufzubauen. Andere Anwendungen können große Identifikatoren beim Lesen der Datei runden.

Bei ungültigen Eingaben leitet [jsonrepair](https://github.com/josdejong/jsonrepair) eine mögliche Korrektur ab. Das Tool prüft, ob sich das Ergebnis als JSON einlesen lässt. Auch eine Zeichenfolge ist gültiges JSON und ein wiederholter Schlüssel kann diese Prüfung bestehen. Prüfe Werte und Struktur, bevor du dich darauf verlässt. Wenn ein System bestimmte Felder oder Typen verlangt, validiere das Ergebnis gegen sein JSON Schema.
