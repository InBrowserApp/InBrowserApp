## Quando usar um teste t para duas amostras

Use o teste t de Welch para comparar as médias de dois grupos independentes, mesmo que tamanhos ou variâncias sejam diferentes. Por exemplo, compare notas de dois grupos de alunos. Se os mesmos alunos fizeram ambos os testes, use um teste pareado. As observações também devem ser independentes dentro de cada grupo. Em amostras pequenas, procure distribuições aproximadamente normais sem valores atípicos extremos.

Insira tamanho, média e **desvio padrão amostral** de cada grupo (usando `n − 1`). Se tiver as notas individuais, calcule esses resumos separadamente com a [calculadora de desvio padrão](../standard-deviation-percentile-calculator/). Ambos os desvios amostrais devem ser positivos aqui.

## Como ler o valor p e o intervalo de confiança

Suponha que 30 alunos de A tenham média de 85 pontos e desvio padrão de 10. Em B, 25 alunos têm média de 79 e desvio padrão de 12. A diferença observada é **6 pontos**. O intervalo de confiança de 95% para a diferença das médias populacionais vai de aproximadamente −0,07 a 12,07 pontos.

O erro padrão é `SE = √(10²/30 + 12²/25)`. Dividir 6 por esse erro dá `t ≈ 1,99`. A fórmula de Welch fornece cerca de 46,83 graus de liberdade. Se as médias populacionais forem iguais e as hipóteses do teste forem atendidas, a probabilidade de observar uma estatística t pelo menos tão extrema em qualquer direção é cerca de **5,25%**.

Em um nível de significância de 5%, o resultado não é suficiente para rejeitar a igualdade das médias. O intervalo inclui zero e também permite uma vantagem substancial para A. O teste não estabelece equivalência. Para estimar uma única média populacional, use a [calculadora de intervalo de confiança](../confidence-interval-calculator/).
