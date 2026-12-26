## Generera Kotlin-dataklasser från JSON

Klistra in ett JSON-objekt eller en array, eller öppna en UTF-8-fil. Välj ett namn för rottypen och kopiera Kotlin-koden eller ladda ner `.kt`-filen. Generatorn körs i webbläsaren. Koden innehåller egenskapsnamn, så kontrollera dem innan du delar den.

För `{"user_id":42,"active":true}` skapar generatorn en `@Serializable` dataklass med `val userId: Long` och `val active: Boolean`. Annoteringen `@SerialName("user_id")` bevarar JSON-nyckeln. Nästlade objekt får egna klasser.

## Avkoda ett API-svar

Aktivera kompilatortillägget Kotlin serialization och lägg till biblioteket `kotlinx-serialization-json`. Med standardtypnamnet och din JSON-sträng i `text` använder du detta uttryck i din applikation.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

För en array på toppnivå är `Response` ett typalias för en lista. I `[{"id":1,"name":"Ada"},{"id":2}]` saknas namnet i den andra posten, så elementklassen använder `val name: String? = null`. Om nyckeln finns i varje post men vissa värden är null kan egenskapen vara null utan att ha ett standardvärde.

## Kontrollera de härledda typerna

Ett exempel kan inte bevisa vilka fält som krävs. Strängar förblir strängar, även datum. Heltal som ryms i 64 bitar med tecken använder `Long`. Decimalvärden kan använda `Double`, som kan avrunda tal. Kontrollera precisionen innan du använder koden för pengar. Tomma arrayer, blandade typer och tal utanför de intervall som stöds kan kräva `JsonElement`.

Använd [JSON-schemageneratorn](../json-schema-generator/) för att beskriva data separat eller [generera Java-klasser](../json-to-java/) för Jackson.
