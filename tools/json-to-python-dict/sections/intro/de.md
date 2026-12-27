## JSON in ein Python-dict oder eine Liste umwandeln

Ein JSON-Objekt oder -Array einfügen oder eine UTF-8-JSON-Datei öffnen. Der Konverter läuft lokal im Browser. Den Ausdruck in ein Notebook, eine Test-Fixture oder ein Skript kopieren. Der Download erstellt `data.py` und weist denselben Wert der Variablen `data` zu. Vor dem Teilen den Inhalt prüfen, da die Datei die ursprünglichen Daten enthält.

Zum Beispiel wird `{"id":"007","active":true,"tags":[null,"false"]}` zu diesem Python-Dictionary.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

JSON-Objekte werden zu Dictionaries und Arrays zu Listen. Der Konverter erhält die Reihenfolge der Schlüssel sowie leere Objekte und Listen. Er wandelt `true`, `false` und `null` nur dann in `True`, `False` und `None` um, wenn sie Werte außerhalb von Zeichenketten sind. Ein Schlüssel wie `"12"` bleibt eine Zeichenkette.

## Wann stattdessen json.loads verwenden

Für eine API-Antwort, die sich zur Laufzeit ändert, nach `import json` die Funktion `json.loads(text)` verwenden. Für eine geöffnete Datei `json.load(file)` verwenden. Ein Python-Literal eignet sich für ein festes Beispiel, das sich bearbeiten lässt, ohne jedes Mal JSON zu parsen. Für typisierte Modelle und Validierung siehe [JSON zu Pydantic](../json-to-pydantic/).

## Große Zahlen und ungültige Eingaben

Ganzzahlziffern werden direkt kopiert. Eine ID wie `9007199254740993` behält ihren exakten Wert. Der Konverter begrenzt Ganzzahlliterale auf 4.300 Ziffern, entsprechend Pythons Standardgrenze für die Dezimalkonvertierung. Zahlen mit Dezimalpunkt oder Exponent werden zu Python-Floats und können gerundet werden. Kennungen mit führenden Nullen in Anführungszeichen setzen.

Doppelte Objektschlüssel werden abgelehnt, damit kein Wert verloren geht. Kommentare und nachgestellte Kommas entfernen und Schlüssel in doppelte Anführungszeichen setzen. Fehlerhafte Eingaben lassen sich mit [JSON Repair](../json-repair/) untersuchen. Der Konverter akzeptiert höchstens 256 KiB, 32 verschachtelte Container und insgesamt 20.000 Objektmitglieder und Array-Elemente.
