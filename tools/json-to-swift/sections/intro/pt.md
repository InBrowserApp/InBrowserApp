## Gerar estruturas Swift a partir de JSON

Cole um objeto ou array JSON ou abra um arquivo UTF-8. Defina o nome do tipo raiz e copie o código para o Xcode ou baixe o arquivo `.swift`. O gerador funciona no navegador. Ele inclui as chaves JSON no código, então revise-as antes de compartilhar.

Para `{"user_id":42,"active":true}`, a estrutura gerada contém `let userId: Int64` e `let active: Bool`. Uma enumeração `CodingKeys` mapeia `userId` para `"user_id"`. Use a estratégia padrão de decodificação de chaves para aplicar esses mapeamentos às chaves originais.

## Decodificar uma resposta de API

Com o nome padrão e o JSON em um valor `Data` do Foundation chamado `data`, decodifique-o em uma função que possa lançar erros.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Para `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` é um alias de tipo para um array. O segundo registro não tem nome, então a estrutura do item usa `let name: String?`. Uma chave ausente e um `null` explícito são decodificados como `nil`. Ao codificar o modelo novamente, essas chaves podem ser omitidas.

## Revisar os tipos inferidos

Uma amostra não prova que um campo está sempre presente. Datas permanecem strings. Inteiros com sinal de 64 bits usam `Int64`. Números decimais podem ser arredondados ao serem decodificados como `Double`. Confira valores monetários e identificadores grandes no contrato da API. Arrays vazios, valores mistos e campos que contêm apenas null podem usar o tipo `JSONValue` incluído. Números muito grandes podem exceder os limites do decodificador.

Use o [gerador de esquema JSON](../json-schema-generator/) para descrever a resposta separadamente ou [gere classes de dados Kotlin](../json-to-kotlin/) para um cliente Android.
