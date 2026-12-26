## Java-Klassen aus einer API-Antwort erzeugen

Füge ein JSON-Objekt oder Array ein oder öffne eine UTF-8-Datei. Lege den öffentlichen Klassennamen fest und kopiere den Code oder lade die passende `.java`-Datei herunter. Die Verarbeitung erfolgt im Browser. Der Code enthält Eigenschaftsnamen und abgeleitete Typen; prüfe die Namen vor dem Teilen.

Beispielsweise erzeugt `{"user_id":42,"active":true}` die öffentlichen Felder `Long userId` und `Boolean active`. Jacksons `@JsonProperty("user_id")` ordnet den ursprünglichen Schlüssel dem Java-Feld zu. Verschachtelte Objekte werden zu statischen Klassen in derselben Datei.

## JSON mit Jackson lesen

Füge Jackson Databind 2.x zum Projekt hinzu. Verwende bei Standardklassennamen und einer Zeichenfolge namens `json` Folgendes in einer Methode, die `IOException` behandelt.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Ein Array auf oberster Ebene erzeugt eine `ArrayList`-Unterklasse. Bei `[{"id":1,"name":"Ada"},{"id":2}]` tragen beide Datensätze zur Elementklasse bei. Das `name` des zweiten Elements ist null. Fehlende Felder und explizite Nullwerte können denselben Java-Wert haben.

## Abgeleitete Typen prüfen

Zeichenfolgen bleiben Zeichenfolgen, auch Datumswerte und IDs mit führenden Nullen. Ganzzahlen verwenden `Long` oder `BigInteger`, Dezimalzahlen `BigDecimal`. Leere Arrays, reine Nullfelder und gemischte Typen benötigen gegebenenfalls `JsonNode`. Prüfe dies anhand deiner API-Dokumentation. Leere Eigenschaftsnamen werden nicht unterstützt.

Ein Beispiel kann nicht beweisen, welche Felder erforderlich sind. Nutze den [JSON-Schema-Generator](../json-schema-generator/), um die Struktur separat zu beschreiben, oder [erzeuge TypeScript-Typen](../json-to-typescript-zod/) für einen Webclient.
