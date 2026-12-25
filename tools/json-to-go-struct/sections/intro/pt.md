## Gere uma struct Go a partir de JSON

Cole um objeto ou array JSON ou abra um arquivo local. Escolha um nome de tipo exportado como `User`. Copie a declaração para seu pacote ou baixe um arquivo-fonte Go completo e ajuste o nome do pacote. O processamento permanece no navegador.

Por exemplo, `{"user_id":42,"active":true}` gera estes campos. As tags preservam as chaves JSON originais quando Go lê os dados.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Como arrays e campos ausentes são tratados?

O gerador examina todos os itens dos arrays e combina os campos dos objetos. Objetos aninhados usam structs inline. Um campo ausente ou às vezes null recebe um ponteiro quando o tipo é conhecido. Campos ausentes também recebem `omitempty`. Ao decodificar em uma nova struct, valores ausentes e null podem se tornar nil.

Números usam `json.Number` para manter a precisão de IDs grandes. Importe `encoding/json` e chame `Int64()` ou `Float64()` conforme necessário, verificando o erro. Strings, incluindo datas, continuam strings.

## O que revisar?

Arrays vazios, tipos mistos e amostras apenas com null deixam alguns tipos desconhecidos, então o código usa `any` (Go 1.18 ou posterior). Objetos com chaves que não podem ser representadas como tags, como as que contêm vírgulas, usam `map[string]any`. Para números dentro de `any`, use `Decoder.UseNumber()` para evitar arredondamento.

Compare os tipos inferidos com o contrato da API. Uma amostra não garante quais campos são obrigatórios. Use o [gerador JSON Schema](/pt/tools/json-schema-generator/) para explorar um esquema.
