## Generera Dart-modeller för Flutter

Klistra in ett API-svar eller öppna en UTF-8-kodad JSON-fil. Ange rottypens namn och kopiera koden till projektet eller ladda ner `.dart`-filen. Generatorn körs lokalt och behåller de ursprungliga JSON-nycklarna i koden. Kontrollera nycklarna innan du delar koden.

För `{"user_id":42,"active":true}` har klassen final-fälten `int userId` och `bool active`. Fabriken `fromJson` läser `user_id` och `toJson` skriver samma nyckel. Nästlade objekt får egna klasser.

## Avkoda och koda ett svar

Den genererade Dart 3-koden använder `dart:convert`. Du kan använda den utan att installera paket eller köra ett byggsteg. Med standardnamnet och en JSON-sträng i `text` kan du anropa dessa hjälpfunktioner i appen.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

För `[{"id":1,"name":"Ada"},{"id":2}]` är `Response` ett alias för `List<ResponseItem>`. Det andra objektet saknar namn, så `name` blir `String?`. Ett fält som saknas kan skrivas tillbaka som `null`.

## Kontrollera de härledda typerna

Ett exempel kan inte fastställa alla möjliga API-svar. Strängar förblir strängar, även datum. Tomma listor och oförenliga värden kan leda till `Object?`. Kontrollera stora identifierare och decimalbelopp eftersom JSON-avkodning kan förlora precision, särskilt på webben. Överväg att skicka identifierare som strängar.

Kontrollera fler exempel med [JSON-formateraren](../json-formatter/) eller beskriv den förväntade strukturen med [JSON-schemageneratorn](../json-schema-generator/).
