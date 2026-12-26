## Kotlin-Data-Classes aus JSON erzeugen

Füge ein JSON-Objekt oder Array ein oder öffne eine UTF-8-Datei. Wähle einen Namen für den Wurzeltyp und kopiere den Kotlin-Code oder lade die `.kt`-Datei herunter. Der Generator läuft im Browser. Der Code enthält Eigenschaftsnamen. Prüfe sie vor dem Teilen.

Für `{"user_id":42,"active":true}` erzeugt der Generator eine `@Serializable` Data Class mit `val userId: Long` und `val active: Boolean`. Die Annotation `@SerialName("user_id")` erhält den JSON-Schlüssel. Verschachtelte Objekte erhalten eigene Klassen.

## Eine API-Antwort dekodieren

Aktiviere das Kotlin-Serialization-Compiler-Plugin und füge die Bibliothek `kotlinx-serialization-json` hinzu. Mit dem Standardtypnamen und deinem JSON-String in `text` kannst du diesen Ausdruck in deiner Anwendung verwenden.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Bei einem Array auf oberster Ebene ist `Response` ein Typalias für eine Liste. In `[{"id":1,"name":"Ada"},{"id":2}]` fehlt der Name im zweiten Datensatz. Daher verwendet die Elementklasse `val name: String? = null`. Ist der Schlüssel dagegen in jedem Datensatz vorhanden, aber sind manche Werte null, ist die Eigenschaft nullable, erhält aber keinen Standardwert.

## Abgeleitete Typen prüfen

Ein Beispiel kann nicht beweisen, welche Felder erforderlich sind. Strings bleiben Strings, auch bei Datumsangaben. Ganzzahlen im vorzeichenbehafteten 64-Bit-Bereich verwenden `Long`. Dezimalzahlen können `Double` verwenden, wobei Rundungen möglich sind. Prüfe die Genauigkeit, bevor du den Code für Geldbeträge einsetzt. Leere Arrays, gemischte Typen und Zahlen außerhalb der unterstützten Bereiche benötigen möglicherweise `JsonElement`.

Nutze den [JSON-Schema-Generator](../json-schema-generator/), um die Daten separat zu beschreiben, oder [erzeuge Java-Klassen](../json-to-java/) für Jackson.
