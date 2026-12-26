## Converter JSON em array associativo PHP

Cole um objeto ou array JSON ou abra um arquivo JSON UTF-8. A conversão ocorre no navegador. **Copiar array** fornece uma expressão para colar após uma atribuição como `$data =`. Adicione um ponto e vírgula para concluir a instrução. O código gerado contém os valores reais; verifique se há dados privados antes de compartilhá-lo.

Por exemplo, `{"id":"007","roles":["editor"],"active":true}` gera este array PHP.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Carregar um arquivo de configuração ou dados de teste

Escolha **Baixar .php** para salvar `data.php`. O arquivo começa com `<?php` e retorna o array. Revise o arquivo, coloque-o ao lado do script e carregue-o com `$data = require __DIR__ . '/data.php';`. Para uma resposta de API ao vivo, decodifique o JSON em tempo de execução com `json_decode($json, true)`.

## Como o PHP trata chaves e números

Objetos JSON se tornam arrays associativos e listas usam índices a partir de zero. Tanto `{}` quanto `[]` se tornam `[]`. O PHP converte uma chave como `"8"` no inteiro `8`, mas mantém `"08"` como string. Ao codificar o resultado novamente em JSON, um objeto com chaves inteiras consecutivas pode se tornar uma lista.

A saída é destinada ao PHP 7 ou posterior de 64 bits. IDs entre aspas mantêm zeros iniciais. Valores decimais e exponenciais usam ponto flutuante e podem ser arredondados. Cifrões, aspas e barras invertidas recebem escape dentro das strings. Inspecione a entrada com o [formatador JSON](../json-formatter/) ou [converta JSON em instruções SQL INSERT](../json-to-sql-insert-converter/) para dados de teste.
