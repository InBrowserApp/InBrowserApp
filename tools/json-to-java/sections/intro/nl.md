## Java-klassen genereren uit een API-respons

Plak een JSON-object of array of open een UTF-8-bestand. Stel de naam van de publieke klasse in en kopieer de code of download het bijbehorende `.java`-bestand. De verwerking blijft in je browser. De code bevat eigenschapsnamen en afgeleide typen; controleer de namen voordat je deelt.

Zo levert `{"user_id":42,"active":true}` de publieke velden `Long userId` en `Boolean active` op. Jacksons `@JsonProperty("user_id")` koppelt de oorspronkelijke sleutel aan het Java-veld. Geneste objecten worden statische klassen in hetzelfde bestand.

## JSON lezen met Jackson

Voeg Jackson Databind 2.x toe aan je project. Gebruik met de standaardklassenaam en een tekenreeks `json` het volgende in een methode die `IOException` afhandelt.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Een array op het hoogste niveau genereert een subklasse van `ArrayList`. Bij `[{"id":1,"name":"Ada"},{"id":2}]` dragen beide records bij aan de itemklasse. De `name` van het tweede item is null. Ontbrekende velden en expliciete nullwaarden kunnen dezelfde Java-waarde hebben.

## Afgeleide typen controleren

Tekenreeksen blijven tekenreeksen, ook datums en ID’s met voorloopnullen. Gehele getallen gebruiken `Long` of `BigInteger`, decimalen `BigDecimal`. Lege arrays, velden met alleen null en gemengde typen kunnen `JsonNode` vereisen. Controleer dit tegen de API-documentatie. Lege eigenschapsnamen worden niet ondersteund.

Een voorbeeld bewijst niet welke velden verplicht zijn. Gebruik de [JSON Schema-generator](../json-schema-generator/) om de structuur apart te beschrijven of [genereer TypeScript-typen](../json-to-typescript-zod/) voor een webclient.
