## Gere classes Java de uma resposta de API

Cole um objeto ou array JSON ou abra um arquivo UTF-8. Defina o nome da classe pública e copie o código ou baixe o arquivo `.java` correspondente. O processamento permanece no navegador. O código inclui nomes de propriedades e tipos inferidos; confira-os antes de compartilhar.

Por exemplo, `{"user_id":42,"active":true}` produz os campos públicos `Long userId` e `Boolean active`. A anotação Jackson `@JsonProperty("user_id")` associa a chave original ao campo Java. Objetos aninhados tornam-se classes estáticas no mesmo arquivo.

## Leia o JSON com Jackson

Adicione Jackson Databind 2.x ao projeto. Com o nome de classe padrão e uma string chamada `json`, use isto em um método que trate `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Um array no nível superior gera uma subclasse de `ArrayList`. Para `[{"id":1,"name":"Ada"},{"id":2}]`, ambos os registros contribuem para a classe de itens. O `name` do segundo item é null. Campos ausentes e null explícito podem ter o mesmo valor Java.

## Confira os tipos inferidos

Strings continuam strings, incluindo datas e IDs com zeros iniciais. Inteiros usam `Long` ou `BigInteger` e decimais usam `BigDecimal`. Arrays vazios, campos apenas com null e tipos mistos podem precisar de `JsonNode`. Confira-os na documentação da API. Nomes de propriedades vazios não são suportados.

Uma amostra não prova quais campos são obrigatórios. Use o [gerador JSON Schema](../json-schema-generator/) para descrever a estrutura separadamente ou [gere tipos TypeScript](../json-to-typescript-zod/) para um cliente web.
