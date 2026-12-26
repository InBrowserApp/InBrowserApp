## Gerar classes de dados Kotlin a partir de JSON

Cole um objeto ou array JSON ou abra um arquivo UTF-8. Escolha um nome para o tipo raiz e copie o código Kotlin ou baixe o arquivo `.kt`. O gerador funciona no navegador. O código inclui nomes de propriedades. Confira-os antes de compartilhá-lo.

Para `{"user_id":42,"active":true}`, o gerador cria uma classe de dados `@Serializable` com `val userId: Long` e `val active: Boolean`. A anotação `@SerialName("user_id")` preserva a chave JSON. Objetos aninhados recebem classes próprias.

## Decodificar uma resposta de API

Ative o plugin do compilador Kotlin serialization e adicione a biblioteca `kotlinx-serialization-json`. Com o nome de tipo padrão e sua string JSON em `text`, use esta expressão no aplicativo.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Para um array no nível raiz, `Response` é um alias de tipo para uma lista. Em `[{"id":1,"name":"Ada"},{"id":2}]`, o segundo registro omite o nome, então a classe dos itens usa `val name: String? = null`. Se a chave estiver presente em todos os registros, mas alguns valores forem null, a propriedade é anulável sem valor padrão.

## Verificar os tipos inferidos

Uma amostra não comprova quais campos são obrigatórios. Strings continuam sendo strings, inclusive datas. Inteiros que cabem em 64 bits com sinal usam `Long`. Valores decimais podem usar `Double`, que pode arredondar números. Verifique a precisão antes de usar o código para valores monetários. Arrays vazios, tipos mistos e números fora dos intervalos suportados podem exigir `JsonElement`.

Use o [gerador de esquema JSON](../json-schema-generator/) para descrever os dados separadamente ou [gere classes Java](../json-to-java/) para Jackson.
