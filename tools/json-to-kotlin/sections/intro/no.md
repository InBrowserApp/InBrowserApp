## Generer Kotlin-dataklasser fra JSON

Lim inn et JSON-objekt eller en array, eller åpne en UTF-8-fil. Velg navn på rottypen og kopier Kotlin-koden eller last ned `.kt`-filen. Generatoren kjører i nettleseren. Koden inneholder egenskapsnavn, så kontroller dem før du deler den.

For `{"user_id":42,"active":true}` lager generatoren en `@Serializable` dataklasse med `val userId: Long` og `val active: Boolean`. Annotasjonen `@SerialName("user_id")` bevarer JSON-nøkkelen. Nøstede objekter får egne klasser.

## Dekod et API-svar

Aktiver Kotlin serialization-kompilatorprogramtillegget og legg til biblioteket `kotlinx-serialization-json`. Med standard typenavn og JSON-strengen i `text` kan du bruke dette uttrykket i applikasjonen.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

For en array på øverste nivå er `Response` et typealias for en liste. I `[{"id":1,"name":"Ada"},{"id":2}]` mangler navnet i den andre posten, så elementklassen bruker `val name: String? = null`. Hvis nøkkelen finnes i alle poster, men noen verdier er null, kan egenskapen være null uten å ha en standardverdi.

## Kontroller de utledede typene

Et eksempel kan ikke bevise hvilke felt som er påkrevd. Strenger forblir strenger, også datoer. Heltall som passer i 64 bit med fortegn, bruker `Long`. Desimaltall kan bruke `Double`, som kan avrunde tall. Kontroller presisjonen før du bruker koden for pengebeløp. Tomme arrayer, blandede typer og tall utenfor støttede områder kan kreve `JsonElement`.

Bruk [JSON-skjemageneratoren](../json-schema-generator/) for å beskrive dataene separat, eller [generer Java-klasser](../json-to-java/) for Jackson.
