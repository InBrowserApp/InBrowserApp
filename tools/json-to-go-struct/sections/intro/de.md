## Go-Struct aus JSON erzeugen

Füge ein JSON-Objekt oder Array ein oder öffne eine lokale Datei. Wähle einen exportierten Typnamen wie `User`. Kopiere die Deklaration in dein Paket oder lade eine vollständige Go-Quelldatei herunter und passe ihren Paketnamen an. Die Verarbeitung bleibt im Browser.

Beispielsweise erzeugt `{"user_id":42,"active":true}` diese Felder. Die Tags erhalten die ursprünglichen JSON-Schlüssel beim Lesen durch Go.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Wie werden Arrays und fehlende Felder behandelt?

Der Generator untersucht alle Array-Elemente und kombiniert Objektfelder. Verschachtelte Objekte verwenden Inline-Structs. Ein fehlendes oder manchmal nullwertiges Feld erhält bei bekanntem Typ einen Zeiger. Fehlende Felder erhalten zusätzlich `omitempty`. Beim Dekodieren in ein neues Struct können fehlende und null-Werte beide nil werden.

Zahlen verwenden `json.Number`, um große IDs exakt zu halten. Importiere `encoding/json` und rufe bei Bedarf `Int64()` oder `Float64()` auf; prüfe dabei den Fehler. Zeichenketten, einschließlich Datumsangaben, bleiben Zeichenketten.

## Was sollte ich prüfen?

Leere Arrays, gemischte Typen und Beispiele nur mit null lassen manche Typen unbekannt, daher verwendet der Code `any` (Go 1.18 oder neuer). Objekte mit Schlüsseln, die nicht als Tags darstellbar sind, etwa mit Kommas, verwenden `map[string]any`. Verwende für Zahlen innerhalb von `any` `Decoder.UseNumber()`, um Rundung zu vermeiden.

Prüfe die abgeleiteten Typen anhand deines API-Vertrags. Ein Beispiel garantiert nicht, welche Felder erforderlich sind. Nutze den [JSON-Schema-Generator](/de/tools/json-schema-generator/), um ein Schema zu untersuchen.
