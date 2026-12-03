## Como comparar dois arquivos Excel ou CSV por uma coluna-chave

Abra a versão anterior como arquivo original e a versão mais recente como arquivo atualizado. Você pode comparar duas pastas de trabalho do Excel, dois arquivos CSV ou um arquivo de cada tipo. Se a pasta de trabalho tiver várias planilhas, escolha a que deseja comparar. Coloque os nomes das colunas na primeira linha preenchida de cada planilha ou arquivo CSV.

Escolha uma coluna-chave em cada arquivo, como o SKU, o número do pedido ou o ID do cliente. As duas colunas-chave podem ter nomes diferentes. Cada registro precisa ter uma chave única e preenchida no seu arquivo. As chaves são comparadas como estão escritas. Por isso, `0012` e `12` são chaves diferentes, e ordenar as linhas de qualquer arquivo não muda o resultado.

## Consultar e exportar as diferenças

Um registro adicionado aparece apenas no arquivo atualizado. Um registro removido aparece apenas no arquivo original. Para registros com a mesma chave, o relatório exibe o valor original e o atualizado de cada campo alterado. O resumo conta os registros. Se três campos mudarem no mesmo registro, ele conta como um único registro alterado.

Use o exemplo de lista de preços para ver um preço atualizado, um SKU descontinuado e um produto novo. Filtre a prévia por tipo de alteração ou baixe o relatório CSV completo. Abra o relatório no Excel, no Google Planilhas ou no LibreOffice e filtre por alteração, chave ou coluna.

## O que é comparado

Os campos são associados pelos cabeçalhos das colunas. Os valores preenchidos em colunas que só existem em uma das versões também aparecem no relatório. Nas células do Excel, a comparação usa os valores exibidos, incluindo os resultados de fórmulas salvos. Para obter uma comparação consistente, use as mesmas unidades e formatos numéricos nas duas versões. Os arquivos são lidos no navegador.
