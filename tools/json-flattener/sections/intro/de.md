## JSON in Schlüsselpfade abflachen

Füge eine API-Antwort ein oder öffne eine UTF-8-Datei. **Abflachen** wandelt verschachtelte Felder in ein einziges JSON-Objekt um. Beispielsweise wird `{"user":{"name":"Maya"},"tags":["web","app"]}` zu `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. So lassen sich Felder verschiedener Antworten vergleichen oder Übersetzungsschlüssel bearbeiten. Für Tabellenspalten nutze den [JSON-zu-CSV-Konverter](/de/tools/json-to-csv-converter/).

## Objekte und Arrays wiederherstellen

Wähle **Verschachteln**, um aus einem flachen Objekt verschachteltes JSON zu erstellen, oder verwende das Ergebnis als Eingabe für die Umkehrung. Ein Punkt trennt Objektschlüssel. Array-Indizes beginnen bei null und stehen in eckigen Klammern. Ein Array auf oberster Ebene verwendet Pfade wie `[0].name`. Der Pfad `items.0` bezeichnet einen Objektschlüssel namens `0`, während `items[0]` ein Array-Element bezeichnet.

Für einen wörtlichen Punkt, eine Klammer oder einen leeren Namen verwende einen Schlüssel in Anführungszeichen innerhalb eckiger Klammern. Der Pfad `["a.b"]` bezeichnet einen Schlüssel. In JSON müssen die Anführungszeichen maskiert werden: `{"[\"a.b\"]":1}`. Große Zahlen, Nullwerte, leere Objekte und Arrays bleiben erhalten. Ein leeres Wurzelarray bleibt `[]`.

## Warum kann eine Umwandlung scheitern?

Jeder flache Wert muss ein Skalar, ein leeres Objekt oder ein leeres Array sein. Doppelte Schlüssel, fehlende Array-Indizes und Konflikte wie `a` zusammen mit `a.b` werden abgelehnt, um Datenverlust zu vermeiden. Prüfe die Eingabe mit dem [JSON-Formatierer](/de/tools/json-formatter/). Die Verarbeitung bleibt im Browser. Ein- und Ausgabe sind auf jeweils 1 MiB, 64 Ebenen und 50.000 Knoten begrenzt.
