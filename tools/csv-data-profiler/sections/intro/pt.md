## Verificar um CSV antes de importar

Cole células de uma planilha ou abra um arquivo CSV ou TSV em UTF-8. Confirme o separador e desative a opção de cabeçalho se a primeira linha contiver dados. O perfil abrange todas as linhas de dados aceitas, até 256 KiB, 100 colunas e 50.000 células incluindo cabeçalhos. Linhas vazias são ignoradas. Uma linha com separadores, mas sem valores, ainda é contada.

## Valores distintos e valores que aparecem uma vez

Uma coluna contém `A7`, `B8`, `A7` e uma célula vazia. Há **1 de 4 (25%) célula vazia** e **2 valores distintos**, pois A7 conta uma vez nesse total. Apenas **1 valor aparece uma vez**: B8. Expanda a coluna para ver os cinco valores não vazios mais frequentes; empates seguem a ordem da primeira ocorrência.

Os valores são comparados como texto exato. `01` e `1` são diferentes, assim como maiúsculas e minúsculas. Espaços são preservados, portanto uma célula apenas com espaços não está vazia. `NULL` e `N/A` também contam como texto.

## Esta coluna pode ser uma chave?

Antes de [unir arquivos CSV](/pt/tools/join-csv-files/), verifique se o número de valores distintos é igual ao número de linhas de dados. Nesse caso, cada linha tem um valor não vazio diferente nessa coluna. IDs repetidos podem ser válidos em um histórico de pedidos. Examine-os no [editor CSV](/pt/tools/csv-editor/) antes de [remover duplicatas](/pt/tools/csv-duplicate-remover/).

Copie ou baixe o resumo para compartilhar contagens sem valores de exemplo. O relatório inclui nomes de colunas; verifique se contêm informações confidenciais antes de compartilhá-lo.
