## Generer Java-klasser fra et API-svar

Lim inn et JSON-objekt eller en array, eller åpne en UTF-8-fil. Angi navnet på den offentlige klassen og kopier koden eller last ned den tilhørende `.java`-filen. Behandlingen skjer i nettleseren. Koden inneholder egenskapsnavn og utledede typer, så kontroller navnene før deling.

For eksempel gir `{"user_id":42,"active":true}` de offentlige feltene `Long userId` og `Boolean active`. Jacksons `@JsonProperty("user_id")` knytter den opprinnelige nøkkelen til Java-feltet. Nøstede objekter blir statiske klasser i samme fil.

## Les JSON med Jackson

Legg til Jackson Databind 2.x i prosjektet. Med standard klassenavn og en streng kalt `json` bruker du dette i en metode som håndterer `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

En array på toppnivå gir en underklasse av `ArrayList`. For `[{"id":1,"name":"Ada"},{"id":2}]` bidrar begge postene til elementklassen. Det andre elementets `name` er null. Manglende felt og eksplisitte nullverdier kan ha samme Java-verdi.

## Kontroller de utledede typene

Strenger forblir strenger, også datoer og ID-er med innledende nuller. Heltall bruker `Long` eller `BigInteger`, og desimaltall bruker `BigDecimal`. Tomme arrayer, felt med bare null og blandede typer kan kreve `JsonNode`. Kontroller disse mot API-dokumentasjonen. Tomme egenskapsnavn støttes ikke.

Et eksempel kan ikke bevise hvilke felt som er obligatoriske. Bruk [JSON Schema-generatoren](../json-schema-generator/) til å beskrive strukturen separat eller [generer TypeScript-typer](../json-to-typescript-zod/) for en webklient.
