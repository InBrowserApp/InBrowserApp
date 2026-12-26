## Kotlin-dataklassen genereren uit JSON

Plak een JSON-object of array, of open een UTF-8-bestand. Kies een naam voor het hoofdtype en kopieer de Kotlin-code of download het `.kt`-bestand. De generator draait in je browser. De code bevat eigenschapsnamen. Controleer die voordat je de code deelt.

Voor `{"user_id":42,"active":true}` maakt de generator een `@Serializable` dataklasse met `val userId: Long` en `val active: Boolean`. De annotatie `@SerialName("user_id")` behoudt de JSON-sleutel. Geneste objecten krijgen eigen klassen.

## Een API-respons decoderen

Schakel de Kotlin serialization-compilerplugin in en voeg de bibliotheek `kotlinx-serialization-json` toe. Gebruik deze expressie in je applicatie met de standaardtypenaam en je JSON-string in `text`.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Voor een array op het hoogste niveau is `Response` een typealias voor een lijst. In `[{"id":1,"name":"Ada"},{"id":2}]` ontbreekt de naam in het tweede record. Daarom gebruikt de elementklasse `val name: String? = null`. Als de sleutel in elk record aanwezig is maar sommige waarden null zijn, is de eigenschap nullable zonder standaardwaarde.

## De afgeleide typen controleren

Een voorbeeld bewijst niet welke velden verplicht zijn. Strings blijven strings, ook datums. Gehele getallen die in 64 bits met teken passen gebruiken `Long`. Decimale waarden kunnen `Double` gebruiken, dat getallen kan afronden. Controleer de precisie voordat je de code voor geldbedragen gebruikt. Lege arrays, gemengde typen en getallen buiten ondersteunde bereiken kunnen `JsonElement` vereisen.

Gebruik de [JSON-schema-generator](../json-schema-generator/) om de gegevens afzonderlijk te beschrijven of [genereer Java-klassen](../json-to-java/) voor Jackson.
