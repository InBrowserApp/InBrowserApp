## Achate JSON em caminhos de chaves

Cole uma resposta de API ou abra um arquivo UTF-8. **Achatar** transforma campos aninhados em um único objeto JSON. Por exemplo, `{"user":{"name":"Maya"},"tags":["web","app"]}` torna-se `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Isso facilita comparar campos entre respostas ou editar chaves de tradução. Para colocar registros em colunas de planilha, use o [conversor de JSON para CSV](/pt/tools/json-to-csv-converter/).

## Restaure objetos e arrays

Escolha **Reconstruir** para recriar JSON aninhado a partir de um objeto plano ou use o resultado como entrada para inverter a conversão. Um ponto separa as chaves de objeto. Índices de array começam em zero e ficam entre colchetes. Um array na raiz usa caminhos como `[0].name`. O caminho `items.0` indica uma chave de objeto chamada `0`, enquanto `items[0]` indica um elemento de array.

Use uma chave entre aspas e colchetes para ponto ou colchete literal ou nome vazio. Por exemplo, `["a.b"]` representa uma única chave. Em JSON, as aspas precisam ser escapadas, como em `{"[\"a.b\"]":1}`. A ferramenta preserva números grandes, valores null, objetos e arrays vazios. Um array raiz vazio permanece `[]`.

## Por que uma conversão pode falhar?

Cada valor plano deve ser escalar, objeto vazio ou array vazio. Chaves duplicadas, índices ausentes e conflitos como `a` junto com `a.b` são rejeitados para evitar perda de dados. Use o [formatador JSON](/pt/tools/json-formatter/) para inspecionar a entrada. Todo o processamento permanece no navegador. Entrada e saída têm limite individual de 1 MiB, com até 64 níveis e 50.000 nós.
