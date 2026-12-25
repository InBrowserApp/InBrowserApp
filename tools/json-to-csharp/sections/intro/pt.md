## Gere classes C# de uma resposta JSON

Cole um objeto ou array JSON ou abra um arquivo JSON UTF-8. Escolha o nome da classe raiz e copie o código ou baixe `Models.cs`. A geração ocorre no navegador. Os nomes das propriedades aparecem no código-fonte, então confira-os antes de compartilhá-lo.

Por exemplo, `{"user_id":42,"isActive":true}` produz uma propriedade `long` chamada `UserId` e uma propriedade `bool` chamada `IsActive`. Os atributos `JsonPropertyName` preservam as chaves JSON originais mesmo quando os nomes C# precisam mudar.

## Leia os dados com System.Text.Json

Adicione o arquivo gerado a um projeto .NET 8. Com o nome de classe padrão e uma string chamada `json`, desserialize assim:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Um array de nível superior gera uma classe de coleção. Para `[{"id":1,"name":"Ada"},{"id":2}]`, o gerador verifica os dois registros e torna `Name` anulável porque o segundo o omite. Uma propriedade ausente e um null explícito podem ambos se tornar null em C#.

## Confira os tipos inferidos

Strings continuam strings, incluindo datas e identificadores com zeros iniciais. Inteiros comuns usam `long` e números fracionários comuns usam `decimal`. Arrays vazios, campos apenas com null, valores incompatíveis e números fora da precisão suportada podem produzir `JsonElement`. Confira esses campos na documentação da API.

Uma amostra não estabelece todos os campos obrigatórios ou valores futuros. Teste mais respostas antes de confiar no modelo. Use o [gerador JSON Schema](../json-schema-generator/) para descrever os dados separadamente ou [JSON para TypeScript](../json-to-typescript-zod/) para um cliente web.
