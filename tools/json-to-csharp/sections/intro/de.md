## C#-Klassen aus einer JSON-Antwort erzeugen

Füge ein JSON-Objekt oder Array ein oder öffne eine UTF-8-JSON-Datei. Wähle einen Namen für die Wurzelklasse, kopiere den Code oder lade `Models.cs` herunter. Die Erzeugung läuft im Browser. Eigenschaftsnamen erscheinen im Quelltext; prüfe sie vor dem Teilen.

Beispielsweise erzeugt `{"user_id":42,"isActive":true}` eine `long`-Eigenschaft namens `UserId` und eine `bool`-Eigenschaft namens `IsActive`. Die `JsonPropertyName`-Attribute erhalten die ursprünglichen JSON-Schlüssel, auch wenn C#-Namen geändert werden müssen.

## Daten mit System.Text.Json lesen

Füge die erzeugte Datei einem .NET-8-Projekt hinzu. Mit dem Standardklassennamen und einer Zeichenkette namens `json` deserialisierst du so:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Ein Array auf oberster Ebene erzeugt eine Sammlungsklasse. Für `[{"id":1,"name":"Ada"},{"id":2}]` prüft der Generator beide Datensätze und macht `Name` nullable, da der zweite ihn auslässt. Eine fehlende Eigenschaft und ein explizites null können in C# beide null werden.

## Abgeleitete Typen prüfen

Zeichenketten bleiben Zeichenketten, einschließlich Daten und Kennungen mit führenden Nullen. Übliche Ganzzahlen verwenden `long`, übliche Bruchzahlen `decimal`. Leere Arrays, Felder nur mit null, inkompatible Werte und Zahlen außerhalb der unterstützten Genauigkeit können `JsonElement` ergeben. Prüfe diese Felder anhand der API-Dokumentation.

Ein Beispiel kann nicht jedes Pflichtfeld oder jeden zukünftigen Wert bestimmen. Teste mit weiteren Antworten, bevor du dich auf das Modell verlässt. Nutze den [JSON-Schema-Generator](../json-schema-generator/) für eine separate Beschreibung oder [JSON zu TypeScript](../json-to-typescript-zod/) für einen Webclient.
