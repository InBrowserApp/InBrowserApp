## Generer Dart-modeller for Flutter

Lim inn et API-svar eller åpne en UTF-8-kodet JSON-fil. Angi navnet på rottypen og kopier koden til prosjektet eller last ned `.dart`-filen. Generatoren kjører lokalt og beholder de opprinnelige JSON-nøklene i koden. Kontroller nøklene før du deler koden.

For `{"user_id":42,"active":true}` har klassen final-feltene `int userId` og `bool active`. Fabrikken `fromJson` leser `user_id`, og `toJson` skriver den samme nøkkelen. Nestede objekter får egne klasser.

## Dekod og kod et svar

Den genererte Dart 3-koden bruker `dart:convert`. Du kan bruke den uten å installere pakker eller kjøre et byggesteg. Med standardnavnet og en JSON-streng i `text` kan du kalle disse hjelpefunksjonene i appen.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

For `[{"id":1,"name":"Ada"},{"id":2}]` er `Response` et alias for `List<ResponseItem>`. Det andre elementet mangler navn, så `name` blir `String?`. Et manglende felt kan skrives tilbake som `null`.

## Kontroller de utledede typene

Et eksempel kan ikke fastslå alle mulige API-svar. Strenger forblir strenger, også datoer. Tomme lister og inkompatible verdier kan føre til `Object?`. Kontroller store identifikatorer og desimalbeløp, siden JSON-dekoding kan miste presisjon, særlig på nettet. Vurder å sende identifikatorer som strenger.

Kontroller flere eksempler med [JSON-formatereren](../json-formatter/) eller beskriv forventet struktur med [JSON-skjemageneratoren](../json-schema-generator/).
