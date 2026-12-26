## Generera Java-klasser från ett API-svar

Klistra in ett JSON-objekt eller en array eller öppna en UTF-8-fil. Ange den publika klassens namn och kopiera koden eller ladda ner motsvarande `.java`-fil. Bearbetningen sker i webbläsaren. Koden innehåller egenskapsnamn och härledda typer, så granska namnen före delning.

Till exempel ger `{"user_id":42,"active":true}` de publika fälten `Long userId` och `Boolean active`. Jacksons `@JsonProperty("user_id")` kopplar den ursprungliga nyckeln till Java-fältet. Nästlade objekt blir statiska klasser i samma fil.

## Läs JSON med Jackson

Lägg till Jackson Databind 2.x i projektet. Med standardklassnamnet och en sträng med namnet `json` använder du detta i en metod som hanterar `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

En array på toppnivå genererar en underklass till `ArrayList`. För `[{"id":1,"name":"Ada"},{"id":2}]` bidrar båda posterna till elementklassen. Det andra elementets `name` är null. Saknade fält och uttryckliga nullvärden kan ha samma Java-värde.

## Granska de härledda typerna

Strängar förblir strängar, även datum och ID:n med inledande nollor. Heltal använder `Long` eller `BigInteger` och decimaltal `BigDecimal`. Tomma arrayer, fält med enbart null och blandade typer kan kräva `JsonNode`. Kontrollera dessa mot API-dokumentationen. Tomma egenskapsnamn stöds inte.

Ett exempel kan inte bevisa vilka fält som krävs. Använd [JSON Schema-generatorn](../json-schema-generator/) för att beskriva strukturen separat eller [generera TypeScript-typer](../json-to-typescript-zod/) för en webbklient.
