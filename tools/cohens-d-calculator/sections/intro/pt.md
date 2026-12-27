## Qual é a diferença entre os grupos?

O d de Cohen expressa a diferença entre duas médias em desvios-padrão. Use-o para comparar grupos independentes medidos na mesma escala, por exemplo duas turmas fazendo a mesma prova. Insira o tamanho, a média e o desvio-padrão amostral de cada grupo. Se um artigo informar o erro padrão da média, multiplique-o pela raiz quadrada do tamanho da amostra para obter o desvio-padrão de uma amostra aleatória simples.

Suponha que 20 alunos do grupo A obtenham média de 85 pontos e 20 do grupo B, 80 pontos. Ambos os desvios-padrão amostrais são de 10 pontos. A diferença de cinco pontos resulta em `d = (85 − 80) / 10 = 0.5` e o g de Hedges é cerca de 0,4901. Troque os grupos para inverter os dois sinais sem alterar a magnitude. Um efeito positivo não é necessariamente desejável quando pontuações menores são melhores.

## Como são calculados o d de Cohen e o g de Hedges

O desvio-padrão combinado é a raiz quadrada da média ponderada das variâncias amostrais. O peso de cada grupo é seu tamanho de amostra menos um. A calculadora divide a média de A menos a de B por esse desvio-padrão. Se ambos os grupos não apresentarem variação, não haverá uma escala pela qual dividir.

O d de Cohen tende a superestimar a magnitude do efeito na população em amostras pequenas. O g de Hedges multiplica d pelo fator de correção `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, em que Γ é a função gama e `ν = nA + nB − 2`. À medida que as amostras crescem, as duas estimativas convergem.

## Escolha da comparação adequada

Uma escala combinada é mais fácil de interpretar quando as populações têm variabilidade semelhante. Avalie o efeito em relação às diferenças relevantes na sua área. O tamanho do efeito, por si só, não estabelece significância estatística. Use o [teste t de Welch](../two-sample-t-test-calculator/) para obter um intervalo de confiança e testar a diferença entre as médias.

Para observações brutas, calcule primeiro o [desvio-padrão amostral](../standard-deviation-percentile-calculator/) de cada grupo. Para pontuações antes e depois das mesmas pessoas, use um [teste t pareado](../paired-t-test-calculator/) para avaliar as mudanças.
