## Dart-modellen voor Flutter genereren

Plak een API-respons of open een UTF-8 JSON-bestand. Stel de naam van het hoofdtype in en kopieer de code naar je project of download het `.dart`-bestand. De generator werkt lokaal en behoudt de oorspronkelijke JSON-sleutels in de code. Controleer de sleutels voordat je de code deelt.

Voor `{"user_id":42,"active":true}` heeft de klasse de final-velden `int userId` en `bool active`. De factory `fromJson` leest `user_id` en `toJson` schrijft dezelfde sleutel. Geneste objecten krijgen eigen klassen.

## Een respons decoderen en coderen

De gegenereerde Dart 3-code gebruikt `dart:convert`. Je kunt deze gebruiken zonder pakketten te installeren of een build uit te voeren. Roep bij de standaardnaam en een JSON-string in `text` deze hulpfuncties aan in je app.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Voor `[{"id":1,"name":"Ada"},{"id":2}]` is `Response` een alias voor `List<ResponseItem>`. Het tweede item heeft geen naam, dus wordt `name` een `String?`. Een ontbrekend veld kan als `null` worden teruggeschreven.

## De afgeleide typen controleren

Een voorbeeld kan niet alle mogelijke API-responsen vaststellen. Strings blijven strings, ook datums. Lege lijsten en onverenigbare waarden kunnen leiden tot `Object?`. Controleer grote identificatienummers en decimale bedragen: JSON-decodering kan precisie verliezen, vooral op het web. Overweeg identificatienummers als strings te versturen.

Controleer meer voorbeelden met de [JSON-formatter](../json-formatter/) of beschrijf de verwachte structuur met de [JSON-schemagenerator](../json-schema-generator/).
