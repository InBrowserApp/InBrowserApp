## Was sind JSONL und NDJSON?

JSON Lines (JSONL) und durch Zeilenumbrüche getrenntes JSON (NDJSON) speichern pro Zeile einen vollständigen JSON-Wert. Anwendungen schreiben üblicherweise für jeden Protokolleintrag, jedes Ereignis oder jede exportierte Zeile ein Objekt. Arrays, Zeichenketten, Zahlen, boolesche Werte und `null` sind ebenfalls gültig. Jede Zeile steht für sich, sodass Programme Datensätze bei ihrem Eintreffen lesen oder anhängen können. Deshalb ist das Format bei strukturierten Protokollen, Ereignisströmen, Datenbankexporten und Datensätzen für maschinelles Lernen verbreitet.

## So öffnest und durchsuchst du eine JSONL-Datei

Öffne eine lokale `.jsonl`-, `.ndjson`-, `.log`- oder Textdatei, ziehe sie in das vorgesehene Feld oder füge den Inhalt in das Quellfeld ein. Der Betrachter prüft jede Zeile, sobald die Eingabe bereit ist. Wähle einen Datensatz aus, um sein formatiertes JSON anzusehen oder seinen Originaltext zu kopieren. Die Suche findet Text in Feldnamen und Werten wie in der Quelle geschrieben und ignoriert Groß- und Kleinschreibung. Beim Suchen oder Wechseln der Seite bleiben die Zeilennummern der Originaldatei zugeordnet.

Dateien und eingefügter Text werden lokal in deinem Browser verarbeitet.

## So findest und korrigierst du ungültige NDJSON-Zeilen

Wähle **Nur Fehler**, um die fehlerhaften Zeilen gesammelt anzusehen. Klappe eine Zeile auf, um die Parsermeldung und den Originaltext zu sehen. Anhand der Zeilennummer findest du dieselbe Stelle in deinem Quelltexteditor; gültige Datensätze bleiben während der Fehlersuche verfügbar.

Häufige Ursachen sind ein unvollständiger Datensatz, ein Schlüssel ohne Anführungszeichen, ein nachgestelltes Komma oder ein einzelner Datensatz, der auf mehrere Zeilen verteilt ist. Verwende UTF-8-Text und einen Wert pro Zeile. Sowohl LF als auch Windows-CRLF funktionieren. Leerzeilen werden als Fehler gemeldet; ein abschließender Zeilenumbruch ist erlaubt. Die Validierung prüft die JSON-Syntax jeder Zeile. Sie verlangt weder gleiche Felder in allen Datensätzen noch die Übereinstimmung mit einem JSON Schema.

## Wann du den JSON-Formatierer verwenden solltest

Verwende den [JSON-Formatierer](../json-formatter/) für ein einzelnes JSON-Dokument, etwa eine übersichtlich formatierte API-Antwort oder ein Array mit mehreren Objekten. Verwende diesen Betrachter, wenn jede physische Zeile ein eigener Datensatz ist, ohne Kommas zwischen den Zeilen und ohne umschließendes Array.
