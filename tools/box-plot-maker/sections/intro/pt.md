## Como criar um boxplot com uma lista de números

Cole uma coluna de uma planilha ou digite os números separados por espaços, ponto e vírgula ou quebras de linha. Use vírgula para os decimais e omita os separadores de milhar. O gráfico é atualizado a cada edição. Baixe o SVG para redimensionar o gráfico sem perder nitidez ou copie as estatísticas para um relatório.

Experimente `1 2 3 4 5 6 7 8 20`. O mínimo é 1, o primeiro quartil é 3, a mediana é 5, o terceiro quartil é 7 e o máximo é 20. Esses valores formam o resumo de cinco números.

## Como interpretar a caixa, os bigodes e os valores atípicos

A caixa representa os 50% centrais dos dados ordenados, de Q1 a Q3. A largura da caixa é a amplitude interquartil, `IQR = Q3 − Q1`. A mediana divide a amostra ordenada em duas metades. Quando Q1 e Q3 coincidem, a caixa se reduz a uma linha.

Os bigodes vão até o menor e o maior valor observado entre os limites `Q1 − 1.5 × IQR` e `Q3 + 1.5 × IQR`, incluindo os próprios limites. No exemplo, a amplitude interquartil é 4 e os limites são −3 e 13. Os bigodes terminam em 1 e 8. O valor 20 é atípico e continua sendo o máximo.

Quando um valor atípico se repete, o gráfico mostra um único círculo, mas cada ocorrência é contada separadamente. Um valor atípico pode ser uma observação válida. Confira a fonte antes de excluí-lo.

## Por que os quartis podem variar

A ferramenta ordena os dados e aplica a interpolação linear na posição `(n − 1) × p`, com a contagem iniciada em zero. O parâmetro `p` vale 0,25, 0,5 ou 0,75. Para `1 2 3 4`, Q1 é 1,75. O método corresponde à função QUARTILE.INC do Excel. Calcular as medianas das metades inferior e superior pode gerar resultados diferentes, especialmente em amostras pequenas.
