## Transforme um array JSON em tabela Markdown

Cole um array de objetos ou abra um arquivo JSON UTF-8. Cada objeto vira uma linha. Campos encontrados mais adiante no array também recebem colunas. Confira a prévia e copie o Markdown para um README, issue ou pull request do GitHub. Você também pode baixar um arquivo `.md`.

Por exemplo, `[{"name":"Maya","score":0},{"name":"Leo"}]` cria duas linhas com colunas `name` e `score`. A pontuação de Maya é `0`. A célula de Leo fica vazia porque o campo está ausente. Um `null` explícito aparece como texto `null`. IDs numéricos grandes mantêm seus dígitos.

## Campos aninhados e arrays

Com a expansão ativada, `{"contact":{"city":"Oslo"}}` cria uma coluna chamada `contact.city`. Um ponto em uma chave literal é marcado com barra invertida para diferenciá-lo de um caminho aninhado. Desative a expansão para manter o objeto como JSON compacto. Arrays sempre permanecem em uma única célula.

Se a resposta envolver os registros em um campo como `data`, copie apenas esse array. Use primeiro o [formatador JSON](/pt/tools/json-formatter/) para examinar a estrutura.

## O que acontece com caracteres Markdown?

O conversor escapa barras verticais e caracteres de formatação para que um valor como `A|B` fique em uma célula. Quebras de linha em strings viram `<br>`. A prévia mostra os dados. Detalhes de renderização, como links automáticos, dependem do destino. Use o [editor de tabelas Markdown](/pt/tools/markdown-table-editor/) para alterar o alinhamento ou editar células.

O processamento permanece no navegador. A entrada é limitada a 64 KiB, 50 colunas e 2.000 células de dados, incluindo células vazias.
