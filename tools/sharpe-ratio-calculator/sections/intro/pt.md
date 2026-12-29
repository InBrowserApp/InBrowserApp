## O que o índice de Sharpe mede?

O índice de Sharpe indica quanto uma aplicação rendeu acima de uma alternativa livre de risco por unidade de volatilidade. Compare fundos usando as mesmas datas, moeda e referência livre de risco. Quando ambos os índices são positivos, um índice maior significa mais retorno excedente por unidade de risco.

## Calcular com dados anuais

Subtraia a taxa anual livre de risco do retorno anual médio aritmético e divida pelo desvio padrão anual dos retornos. Para um fundo com retorno médio de 12%, volatilidade de 15% e taxa livre de risco de 3%, o índice é `(12 − 3) / 15 = 0.60`. O resultado não tem unidade. A [taxa de crescimento anual composta](../cagr-calculator/) mede o crescimento composto e pode diferir da média aritmética.

## Calcular com retornos mensais

Cole uma coluna de retornos percentuais de meses consecutivos, incluindo perdas e meses com retorno zero. Use retornos totais com distribuições reinvestidas, não preços ou saldos. Linhas vazias são ignoradas, portanto confira se não faltam meses. Todos os cálculos são feitos no navegador.

A calculadora converte uma taxa anual efetiva livre de risco constante em seu equivalente mensal, calculando a raiz duodécima de um mais a taxa decimal e subtraindo um. Ela subtrai essa taxa mensal do retorno mensal médio, divide pelo desvio padrão amostral (usando `n − 1`) e multiplica por `√12` para anualizar.

Com retornos mensais de 3%, −1% e 1% e taxa livre de risco zero, a média é 1% e o desvio padrão amostral é 2%. O índice anualizado é aproximadamente 1,732. Três meses ilustram o cálculo, mas geram uma estimativa muito incerta. A escala pela raiz quadrada pressupõe retornos mensais não correlacionados e variância estável.

## O índice de Sharpe pode ser negativo?

Sim. Um índice negativo indica que a aplicação rendeu menos que a referência livre de risco. Com o mesmo retorno excedente negativo, maior volatilidade aproxima o índice de zero; compare separadamente os retornos e riscos subjacentes. Com volatilidade zero, o índice é indefinido. Para medir seu retorno com aportes e retiradas em datas diferentes, use a [calculadora XIRR](../xirr-calculator/).
