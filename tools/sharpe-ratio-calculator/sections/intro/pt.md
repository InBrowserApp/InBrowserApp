## O que o índice de Sharpe mede?

O índice de Sharpe indica quanto uma aplicação rendeu acima de uma alternativa livre de risco por unidade de volatilidade. Compare fundos usando as mesmas datas, moeda e referência livre de risco. Quando ambos os índices são positivos, um índice maior significa mais retorno excedente por unidade de risco.

## Calcular com dados anuais

Subtraia a taxa anual livre de risco do retorno anual médio aritmético e divida pelo desvio padrão anual dos retornos. Para um fundo com retorno médio de 12%, volatilidade de 15% e taxa livre de risco de 3%, o índice é `(12 − 3) / 15 = 0.60`. O resultado não tem unidade. A [taxa de crescimento anual composta](../cagr-calculator/) mede o crescimento composto e pode diferir da média aritmética.

## Calcular com retornos mensais

Cole os percentuais de meses consecutivos, um por linha. Trate dividendos e taxas de forma consistente. Digite 0 para meses sem variação. Linhas vazias são ignoradas, então confira a quantidade de meses. Para uma taxa livre de risco efetiva anual r em formato decimal, a taxa mensal é `(1 + r)^(1/12) − 1`.

Subtraia essa taxa da média aritmética e divida pelo desvio padrão amostral (variância com denominador n − 1). Se os retornos mensais forem independentes e a distribuição for estável, multiplique por √12 para estimar o índice anualizado.

Com 1%, −1% e 3%, a média é 1% e o desvio padrão amostral é 2%. Com taxa de referência zero, o índice anualizado é aproximadamente **1,7321**. Três meses ilustram o cálculo, mas a estimativa é muito incerta.

## O índice de Sharpe pode ser negativo?

Sim. Um índice negativo indica que a aplicação rendeu menos que a referência livre de risco. Com o mesmo retorno excedente negativo, maior volatilidade aproxima o índice de zero; compare separadamente os retornos e riscos subjacentes. Com volatilidade zero, o índice é indefinido. Para medir seu retorno com aportes e retiradas em datas diferentes, use a [calculadora XIRR](../xirr-calculator/).
