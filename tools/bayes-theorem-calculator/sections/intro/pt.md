## Qual é a probabilidade de um defeito real após um alerta?

Suponha que 1% das peças sejam defeituosas. Um scanner sinaliza 90% das peças defeituosas e 5% das boas. Entre 10.000 peças, esperam-se 90 alertas corretos das 100 defeituosas e 495 alertas falsos das 9.900 boas. Apenas 90 das 585 peças sinalizadas são defeituosas, cerca de 15,38%. Mesmo uma pequena taxa de falsos positivos importa quando as peças boas são muito mais comuns.

## Insira as três probabilidades

Use a taxa de base na população testada como probabilidade a priori. A taxa de verdadeiros positivos também é chamada de sensibilidade. Se souber a especificidade, subtraia-a de 100% para obter a taxa de falsos positivos. Por exemplo, 95% de especificidade significa 5% de falsos positivos entre as peças boas.

## Teorema de Bayes

Seja `A` um defeito e `B` um alerta. A probabilidade de um alerta é `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Divida a probabilidade conjunta de defeito e alerta por esse total para obter a probabilidade a posteriori, `P(A|B) = P(A) × P(B|A) / P(B)`.

Se um alerta for impossível, a probabilidade a posteriori não estará definida. As contagens esperadas podem ser fracionárias. Para estimar a probabilidade de um determinado número de alertas em verificações independentes com a mesma probabilidade de alerta, use a opção binomial na [calculadora de distribuições de probabilidade](../probability-distribution-calculator/).
