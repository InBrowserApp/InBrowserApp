## Como calcular uma matriz de correlação

Copie as colunas de uma planilha com os nomes na primeira linha. Cada linha deve representar uma observação, como as vendas e o clima do mesmo dia. Exclua datas, identificadores e outros rótulos. Se não houver cabeçalhos, desmarque a opção da primeira linha para usar A, B, C e assim por diante. Se usar vírgula decimal, separe as colunas por tabulações ou pontos e vírgulas.

Veja a célula onde duas variáveis se cruzam. Nos seis dias do exemplo, a correlação de Pearson entre temperatura e vendas de bebidas frias é de aproximadamente **0,951**. Para as bebidas quentes, é de **−0,922**. A matriz é simétrica e a diagonal compara cada coluna consigo mesma.

## Pearson ou Spearman?

O **r de Pearson** mede a associação linear. Divide-se a soma dos produtos dos desvios pareados em relação às respectivas médias pela raiz quadrada do produto das duas somas de desvios ao quadrado. Um único valor atípico pode alterar bastante o resultado. Veja o gráfico de dispersão de um par na [calculadora de regressão linear](../linear-regression-calculator/).

O **ρ de Spearman** mede a regularidade com que uma variável sobe ou desce à medida que a outra aumenta. A fórmula de Pearson é aplicada aos postos, com o posto médio para os empates. Na comparação com as vendas de bebidas frias, os dois dias de 22 graus recebem o posto 4,5 para a temperatura.

## O que significam as cores e os tamanhos das amostras?

Valores próximos de +1 indicam uma relação positiva forte e os próximos de −1, uma relação negativa forte. O zero pode ocultar uma relação curva. Correlação por si só não comprova causalidade.

Cada célula usa apenas linhas com os dois valores e recalcula os postos nessas linhas. A falta de uma contagem de visitantes reduz para cinco as observações nos pares com essa variável. Com apenas duas observações e variação nas duas colunas, o coeficiente sempre vale +1 ou −1. Confira **n** antes de tirar conclusões. A correlação com uma coluna constante é indefinida.

Copie os coeficientes para uma planilha ou baixe o CSV. A exportação inclui os nomes das colunas e deixa em branco os valores indefinidos. Compare a dispersão das variáveis com o [gerador de boxplot](../box-plot-maker/).
