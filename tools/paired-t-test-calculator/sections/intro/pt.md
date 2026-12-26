## Quando usar um teste t emparelhado

Use um teste t emparelhado para comparar duas pontuações do mesmo aluno, leituras de dois instrumentos nos mesmos objetos ou medições de pares formados deliberadamente. Cada linha tem de corresponder ao mesmo par. Ordenar as colunas separadamente destrói essa relação. Para grupos independentes, use o [teste t para duas amostras independentes](../two-sample-t-test-calculator/).

Cole duas colunas numéricas sem cabeçalho. Cada linha contém primeiro o valor antes e depois o valor após. Se faltar uma medição, verifique os dados originais. Nunca desloque os valores restantes para cima para preencher uma lacuna. O teste usa apenas pares completos.

## Exemplo com pontuações antes e depois

No exemplo, a primeira pontuação passa de 68 para 72, uma diferença de +4. As oito diferenças são 4, 2, −1, 5, 3, 1, 2 e 0. O aumento médio é de 2 pontos, com um intervalo de confiança de 95% de cerca de 0,33 a 3,67 pontos.

O teste dá `t = 2.828` com 7 graus de liberdade e um valor p bilateral de cerca de 0,0255. Inverter as colunas altera os sinais da diferença média e da estatística t. O intervalo passa a ser de cerca de −3,67 a −0,33 e o valor p mantém-se igual.

## Fórmula e interpretação

Em cada linha, subtraia a primeira medição à segunda. Seja `n` o número de pares, `d` a média das diferenças e `s` o seu desvio padrão amostral. O erro padrão é `s / √n`. Divida a diferença média por esse erro padrão para obter `t`. O intervalo de 95% estende-se de cada lado da média por um valor crítico de t multiplicado pelo erro padrão, com `n − 1` graus de liberdade.

O teste pressupõe pares independentes. Com amostras pequenas, verifique se as **diferenças** têm uma distribuição aproximadamente normal, sem valores atípicos extremos. Se todas as diferenças forem iguais, o erro padrão é zero e o teste não pode ser calculado.

Sob estes pressupostos e com uma diferença média populacional de zero, o valor p é a probabilidade de obter uma estatística t pelo menos tão afastada de zero em qualquer uma das direções. Use a variação estimada e o respetivo [intervalo de confiança](../confidence-interval-calculator/) para avaliar a magnitude e a incerteza do efeito. Um valor p pequeno, por si só, não estabelece causalidade.
