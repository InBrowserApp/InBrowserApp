## Eine Textspalte in eine YAML-Liste umwandeln

Füge eine Spalte mit Namen, Produktcodes oder Testeingaben ein oder öffne eine UTF-8-TXT-Datei. Der Standardmodus erstellt eine YAML-Sequenz mit einer Zeichenfolge pro nicht leerer Zeile. Reihenfolge, doppelte Einträge und Leerzeichen innerhalb jeder Zeile, auch an beiden Enden, bleiben erhalten.

Füge beispielsweise diese drei Zeilen ein.

```text
001
true
North: blue
```

Ein YAML-Reader erkennt drei Zeichenfolgen, entsprechend `["001", "true", "North: blue"]`. Der Konverter fügt bei Bedarf Anführungszeichen hinzu, damit führende Nullen erhalten bleiben, `true` Text bleibt und der Doppelpunkt keinen Schlüssel erzeugt. Du kannst das Ergebnis in eine Konfigurationsdatei kopieren oder als `.yaml` herunterladen.

## Eine Nachricht oder Vorlage zusammenhalten

Wähle die Option für eine einzelne Zeichenfolge für eine E-Mail-Vorlage, Versionshinweise oder einen Absatz. Die gesamte Eingabe wird zu einem YAML-Wert. Leere Zeilen und der abschließende Zeilenumbruch sind relevant. Windows-Zeilenenden und die älterer Mac-Systeme werden in beiden Modi zu LF normalisiert.

## Was, wenn mein Text bereits Schlüssel enthält?

Dieses Tool behandelt jede Zeile als Daten. Es leitet aus Satzzeichen keine Konfigurationsstruktur ab. Um vorhandene Schlüssel und Werte zu erhalten, verwende den [JSON-zu-YAML-Konverter](/de/tools/json-to-yaml-converter/), den [TOML-zu-YAML-Konverter](/de/tools/toml-to-yaml-converter/) oder den [.env-Konverter](/de/tools/env-converter/).
