## Ein GraphQL-Schema öffnen

Fügen Sie ein Schema in der GraphQL Schema Definition Language (SDL) ein, öffnen Sie eine Schemadatei oder importieren Sie das Ergebnis einer GraphQL-Introspektion im JSON-Format. Wählen Sie **Schema erkunden**, um die Typen und benutzerdefinierten Direktiven zu durchsuchen. Das geht auch mit gespeicherten Schemas und APIs, die vom Browser aus nicht erreichbar sind.

## Vom Feld zum zugehörigen Typ wechseln

Wählen Sie **Beispiel verwenden** und öffnen Sie die Query-Wurzel. Suchen Sie das Feld `book` und prüfen Sie das erforderliche Argument `id: ID!`. Wählen Sie dann `Book`, um die Felder zu sehen, die Sie abfragen können. Ein nachgestelltes `!` bedeutet, dass an dieser Stelle kein null-Wert zulässig ist. Eckige Klammern wie in `[Book!]!` kennzeichnen eine Liste. An der Position der Ausrufezeichen erkennen Sie, ob die Liste selbst oder ihre Elemente null sein dürfen.

## Introspektions-JSON öffnen

Öffnen Sie das gespeicherte Introspektionsergebnis aus Ihrem GraphQL-Client. Der Explorer akzeptiert ein JSON-Objekt mit `__schema` oder eine Antwort mit `data.__schema`. Eine gewöhnliche GraphQL-Abfrage liefert Datensätze. Nutzen Sie den Schemaexport Ihres Clients oder eine Introspektionsabfrage, um eine Datei zu erhalten, die die API beschreibt.
