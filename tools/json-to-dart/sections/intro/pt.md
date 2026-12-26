## Gerar modelos Dart para Flutter

Cole uma resposta de API ou abra um arquivo JSON UTF-8. Defina o nome do tipo raiz e copie o código para seu projeto ou baixe o arquivo `.dart`. O gerador funciona localmente e mantém as chaves JSON originais no código. Confira as chaves antes de compartilhá-lo.

Para `{"user_id":42,"active":true}`, a classe tem os campos final `int userId` e `bool active`. A factory `fromJson` lê `user_id`, e `toJson` escreve a mesma chave. Objetos aninhados recebem suas próprias classes.

## Decodificar e codificar uma resposta

O código Dart 3 gerado usa `dart:convert`. Você pode usá-lo sem instalar pacotes ou executar uma compilação. Com o nome padrão e uma string JSON em `text`, chame estas funções no aplicativo.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Para `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` é um alias de `List<ResponseItem>`. O segundo item não tem nome, então `name` se torna `String?`. Um campo ausente pode ser escrito novamente como `null`.

## Revisar os tipos inferidos

Uma amostra não determina todas as respostas possíveis de uma API. Strings continuam sendo strings, inclusive datas. Listas vazias e valores incompatíveis podem resultar em `Object?`. Revise identificadores grandes e valores decimais, pois a decodificação JSON pode perder precisão, especialmente na web. Considere enviar identificadores como strings.

Confira mais exemplos com o [formatador JSON](../json-formatter/) ou descreva a estrutura esperada com o [gerador de esquema JSON](../json-schema-generator/).
