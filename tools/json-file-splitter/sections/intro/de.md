## JSON-Datei in kleinere Dateien aufteilen

Wähle **Anzahl der Datensätze** für Stapelimporte oder **Dateigröße** für Upload-Grenzen. Wähle die Datei, lege die Grenze fest und lade das ZIP herunter. Entpacke es und importiere die nummerierten Teile der Reihe nach. Die Verarbeitung erfolgt im Browser. Jeder Teil ist für sich gültig.

Eine JSON-Datei muss auf oberster Ebene ein Array enthalten. Bei zwei Datensätzen pro Datei wird `[1, 2, 3]` zu `[1,2]` und `[3]`. Bei 2.500 Datensätzen und einer Grenze von 1.000 enthalten die drei Dateien **1.000**, **1.000** und **500** Datensätze. Verschachtelte Arrays und Objekte bleiben bei ihrem übergeordneten Datensatz. Große IDs wie `9007199254740993` behalten alle Ziffern.

## JSON-Arrays und JSON Lines

Verwende `.json` für ein Array. Bei `.jsonl` oder `.ndjson` steht ein vollständiger JSON-Wert pro Zeile. Leerzeilen werden übersprungen. Jede Ausgabedatei behält das Eingabeformat. Zum vorherigen Umwandeln nutze den [JSON- und JSONL-Konverter](/de/tools/json-jsonl-converter/).

## So funktioniert die Größenbegrenzung

Ein KB entspricht 1.000 Bytes und ein MB 1.000.000 Bytes. Die Grenze umfasst Array-Klammern und Kommas beziehungsweise den Zeilenumbruch nach jedem JSON-Lines-Datensatz. Sie gilt für jede entpackte Datei. Ein Zeichen kann mehrere UTF-8-Bytes benötigen. Passt ein einzelner Datensatz nicht hinein, erhöhe die Grenze.

Verwende eine UTF-8-Datei bis **100 MiB**. Ein ZIP kann bis zu **2.000 Dateien** enthalten. Für mehr Teile erhöhe die Datensatzanzahl oder Größe pro Datei. Zum erneuten Zusammenführen von Arrays nutze [JSON-Dateien zusammenführen](/de/tools/merge-json-files/) innerhalb der dortigen Datei- und Größenbegrenzungen.
