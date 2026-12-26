## Dart-Modelle für Flutter erzeugen

Füge eine API-Antwort ein oder öffne eine UTF-8-JSON-Datei. Lege den Namen des Wurzeltyps fest und kopiere den Code in dein Projekt oder lade die `.dart`-Datei herunter. Der Generator läuft lokal und behält die ursprünglichen JSON-Schlüssel im Code. Prüfe die Schlüssel vor dem Teilen.

Für `{"user_id":42,"active":true}` enthält die Klasse die finalen Felder `int userId` und `bool active`. Die Factory `fromJson` liest `user_id`, und `toJson` schreibt denselben Schlüssel. Verschachtelte Objekte erhalten eigene Klassen.

## Eine Antwort dekodieren und kodieren

Der generierte Dart-3-Code verwendet `dart:convert`. Du kannst ihn ohne Paketinstallation oder Build-Schritt verwenden. Rufe bei Verwendung des Standardnamens und eines JSON-Strings in `text` diese Hilfsfunktionen in deiner App auf.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Für `[{"id":1,"name":"Ada"},{"id":2}]` ist `Response` ein Alias für `List<ResponseItem>`. Dem zweiten Element fehlt der Name, daher wird `name` zu `String?`. Ein fehlendes Feld kann als `null` zurückgeschrieben werden.

## Abgeleitete Typen prüfen

Ein Beispiel kann nicht jede mögliche API-Antwort bestimmen. Strings bleiben Strings, auch bei Datumswerten. Leere Listen und inkompatible Werte können zu `Object?` führen. Prüfe große Kennungen und Dezimalbeträge, da die JSON-Dekodierung insbesondere im Web Genauigkeit verlieren kann. Sende Kennungen gegebenenfalls als Strings.

Prüfe weitere Beispiele mit dem [JSON-Formatierer](../json-formatter/) oder beschreibe die erwartete Struktur mit dem [JSON-Schema-Generator](../json-schema-generator/).
