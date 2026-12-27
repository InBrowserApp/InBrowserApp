## JSON-Schlüssel vor dem Dateivergleich sortieren

Füge JSON ein oder öffne eine UTF-8-Datei. Standardmäßig werden Schlüssel aufsteigend sortiert. Wähle die absteigende Reihenfolge, um den Vergleich in jedem Objekt umzukehren. Kopiere das formatierte Ergebnis oder lade eine JSON-Datei herunter. Die Verarbeitung erfolgt im Browser.

Beispiel: `{"z":2,"a":[{"y":1,"b":0},3]}` wird zu `{"a":[{"b":0,"y":1},3],"z":2}`, ergänzt um Einrückungen. Auch das Objekt im Array wird sortiert. Die Zahl `3` bleibt an zweiter Stelle, da die Array-Reihenfolge eine Bedeutung haben kann.

Sortiere beide Versionen einer Konfigurationsdatei gleich, bevor du [Text Diff](../text-diff/) verwendest. So sind geänderte Werte leichter erkennbar. Um nur die Abstände zu ändern, verwende den [JSON Formatter](../json-formatter/).

## Wie werden Eigenschaftsnamen verglichen?

Die Sortierung vergleicht dekodierte Namen anhand von UTF-16-Codeeinheiten und unterscheidet Groß- und Kleinschreibung. Aufsteigend steht `"10"` vor `"2"` und `"Z"` vor `"a"`. Die Reihenfolge ist unabhängig von der Oberflächensprache. Zeichenfolgen behalten ihre Escape-Sequenzen, und Zahlen wie `9007199254740993`, `-0` und `1.20e+3` behalten ihre ursprüngliche Schreibweise.

## Warum wurde die Eingabe abgelehnt?

Doppelte Namen können dazu führen, dass ein JSON-Parser einen Wert verwirft. Im selben Objekt bezeichnen `"a"` und `"\u0061"` denselben Schlüssel. Behebe Duplikate vor dem Sortieren. Jedes Objekt in einem Array kann trotzdem einen eigenen Schlüssel `"a"` haben.

Verwende striktes JSON mit doppelten Anführungszeichen. Prüfe bei Kommentaren, abschließenden Kommas oder fehlenden Anführungszeichen die von [JSON Repair](../json-repair/) vorgeschlagenen Änderungen. Die Grenzen sind 1 MiB Eingabe, 50.000 Werte einschließlich Containern, 64 Verschachtelungsebenen und 2 MiB formatierte Ausgabe. Einrückungen können tief verschachtelte Dateien erheblich vergrößern.
