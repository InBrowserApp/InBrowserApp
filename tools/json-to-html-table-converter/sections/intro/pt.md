## Transformar um array JSON em uma tabela HTML

Cole um array de objetos ou abra um arquivo JSON em UTF-8. Cada objeto vira uma linha e cada campo vira um cabeçalho de coluna. Se uma resposta de API contiver a lista em um campo como `data`, use o [formatador JSON](../json-formatter/) para encontrar e copiar apenas o array.

Por exemplo, `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` gera duas linhas e três colunas. A pontuação de Maya permanece `0`. A pontuação ausente de Leo deixa uma célula vazia. Um `null` explícito aparece como texto. IDs numéricos longos mantêm todos os dígitos.

## Como campos aninhados viram colunas

Com a expansão ativada, `{"contact":{"city":"Oslo"}}` cria uma coluna chamada `contact.city`. Um ponto literal no nome de um campo recebe uma barra invertida para distinguir os dois caminhos. Desative a expansão para manter cada objeto aninhado como JSON compacto. Arrays permanecem sempre em uma única célula.

## Copiar a tabela ou baixar uma página

Confira a prévia e copie o fragmento `<table>` para o código-fonte HTML de um relatório ou uma publicação de blog. Os cabeçalhos de coluna usam `<th scope="col">` para que leitores de tela possam associá-los às células de dados. O conversor escreve `A&B` como `A&amp;B`, trata tags como texto e transforma quebras de linha em `<br>`. O CSS do seu site controla a aparência.

Baixe o arquivo HTML independente para abri-lo diretamente no navegador. Para um README, use [JSON para tabela Markdown](../json-to-markdown-table-converter/). Para células de planilha, use [CSV para tabela HTML](../csv-to-html-table-converter/).

A conversão ocorre localmente. Os limites são 64 KiB de entrada UTF-8, 50 colunas e 2.000 células de dados, incluindo as vazias.
