## Ein JSON-Array in JSON Lines umwandeln

Wähle **JSON → JSONL** und füge ein JSON-Array ein. Klicke auf **In JSONL umwandeln**, damit jedes Element in einer eigenen Zeile steht. Wenn du eine UTF-8-Datei öffnest oder das Beispiel lädst, startet die Umwandlung sofort. Bei Dateien mit der Endung `.jsonl` oder `.ndjson` wechselt der Konverter automatisch zu **JSONL → JSON**.

Eine API kann zum Beispiel zwei Ereignisse in einem Array zurückgeben.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

Die JSONL-Datei enthält zwei Datensätze. Die äußeren eckigen Klammern des Arrays und das Komma zwischen den Datensätzen entfallen.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## JSONL oder NDJSON in ein JSON-Array umwandeln

Wähle **JSONL → JSON**, um Protokolleinträge oder exportierte Datensätze in einem einzigen Array zusammenzufassen. Jede nicht leere Zeile muss genau einen vollständigen JSON-Wert enthalten. Ein Datensatz kann ein Objekt, eine Zeichenkette, eine Zahl, ein boolescher Wert, `null` oder ein Array sein. Ein verschachteltes Array bleibt als einzelnes Element erhalten.

Der Konverter überspringt Leerzeilen und zeigt bei einem unvollständigen Datensatz die ursprüngliche Zeilennummer an. Korrigiere die Zeile und starte die Umwandlung erneut. Im [JSONL-Betrachter und -Validator](/de/tools/jsonl-viewer/) kannst du einzelne Datensätze prüfen.

## Was bleibt bei der Umwandlung erhalten?

Die Reihenfolge der Datensätze, große ganzzahlige IDs wie `9007199254740993` und Leerzeichen in Zeichenketten bleiben erhalten. Schreibe Zeilenumbrüche innerhalb einer Zeichenkette als `\n`, damit der Datensatz in einer Zeile bleibt. Ein einzelnes JSON-Objekt ergibt eine Zeile. Wandelst du diese Zeile zurück, erhältst du ein Array mit diesem Objekt. Ein leeres Array ergibt eine leere JSONL-Datei.

Deine Dateien bleiben in deinem Browser. Auch bei gekürzter Vorschau kannst du das vollständige Ergebnis kopieren oder herunterladen. Für eine Tabelle mit einer Zeile pro Objekt nutze [JSONL in CSV umwandeln](/de/tools/jsonl-to-csv-converter/).
