## JSON in ein assoziatives PHP-Array konvertieren

Füge ein JSON-Objekt oder Array ein oder öffne eine UTF-8-JSON-Datei. Die Konvertierung erfolgt im Browser. **Array kopieren** liefert einen Ausdruck für eine Zuweisung wie `$data =`. Schließe die Anweisung mit einem Semikolon ab. Der erzeugte Code enthält die tatsächlichen Werte; prüfe ihn vor dem Teilen auf private Daten.

Zum Beispiel ergibt `{"id":"007","roles":["editor"],"active":true}` dieses PHP-Array.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Konfigurationsdatei oder Testdaten laden

Wähle **.php herunterladen**, um `data.php` zu speichern. Die Datei beginnt mit `<?php` und gibt das Array zurück. Prüfe die Datei, lege sie neben dein Skript und lade sie mit `$data = require __DIR__ . '/data.php';`. Eine aktuelle API-Antwort dekodierst du stattdessen zur Laufzeit mit `json_decode($json, true)`.

## Wie PHP Schlüssel und Zahlen behandelt

JSON-Objekte werden zu assoziativen Arrays, Listen erhalten Indizes ab null. Sowohl `{}` als auch `[]` werden zu `[]`. PHP wandelt einen Schlüssel wie `"8"` in die Ganzzahl `8` um, behält aber `"08"` als Zeichenkette. Bei der Rückumwandlung in JSON kann ein Objekt mit aufeinanderfolgenden ganzzahligen Schlüsseln zu einer Liste werden.

Die Ausgabe ist für 64-Bit-PHP 7 oder neuer bestimmt. IDs in Anführungszeichen behalten führende Nullen. Dezimal- und Exponentialwerte verwenden Fließkommazahlen und können gerundet werden. Dollarzeichen, Anführungszeichen und umgekehrte Schrägstriche werden in Zeichenketten maskiert. Prüfe die Eingabe mit dem [JSON-Formatierer](../json-formatter/) oder [konvertiere JSON in SQL-INSERT-Anweisungen](../json-to-sql-insert-converter/) für Testdatenbanken.
