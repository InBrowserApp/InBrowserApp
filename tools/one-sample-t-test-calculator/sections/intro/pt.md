## Comparar a média de uma amostra com uma referência

Um teste t para uma amostra avalia se a média de uma população difere de um valor especificado quando o desvio padrão da população é desconhecido. Cole as observações ou introduza o tamanho, a média e o desvio padrão da amostra. Use o desvio padrão calculado com `n − 1` no denominador da variância. Todos os cálculos são feitos no navegador.

Uma equipa de entregas quer verificar uma meta de 30 minutos. Oito tempos de entrega em minutos são `29 30 31 32 32 33 34 35`. A média é 32 e o desvio padrão amostral é 2. A diferença é de **2 minutos**. Com 7 graus de liberdade, a estatística t é cerca de 2,828 e o valor p bilateral cerca de 0,0255. O intervalo de confiança bilateral de 95% para a média da população vai aproximadamente de 30,33 a 33,67 minutos.

## Uma ou duas caudas?

Escolha a alternativa antes de analisar os dados. Use o teste bilateral se uma diferença em qualquer direção for relevante. Se a pergunta inicial for se a média excede 30 minutos, o valor p da cauda superior é cerca de 0,0127. Para uma média inferior a 30 é cerca de 0,9873. Alterar a alternativa altera o valor p. O intervalo apresentado é sempre bilateral.

O erro padrão é `s / √n`. Divida a média amostral menos a referência por este erro padrão para obter t. Sob a hipótese nula e os pressupostos do teste, o valor p mede a frequência de uma estatística pelo menos tão extrema na direção escolhida. Um valor p elevado não prova igualdade.

## Quando usar outro teste

As observações devem ser independentes. Em amostras pequenas, verifique se há forte assimetria e valores atípicos e use o teste apenas se a população for aproximadamente normal. Para dois grupos independentes, use o [teste t de Welch](../two-sample-t-test-calculator/). Para duas medições nas mesmas unidades, use o [teste t emparelhado](../paired-t-test-calculator/). Para estimar uma média sem testar uma referência, use a [calculadora de intervalo de confiança](../confidence-interval-calculator/).
