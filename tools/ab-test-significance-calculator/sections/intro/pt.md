## Como comparar duas taxas de conversão

Use uma linha de dados por grupo. Em um teste de cadastro, informe os visitantes únicos atribuídos a cada versão e quantos se cadastraram. Use o mesmo período de observação e a mesma definição de conversão nos dois grupos. Um visitante que se cadastra duas vezes conta apenas uma vez.

No exemplo, 100 de 1000 visitantes convertem em A e 120 de 1000 em B. As taxas são 10% e 12%.

- A **diferença absoluta** é B menos A. O aumento é de 2 pontos percentuais.
- A **variação relativa** divide a diferença por A. O aumento é de 20%. Quando A é zero, essa razão é indefinida, mas a diferença em pontos continua válida.

## A diferença é estatisticamente significativa?

O teste z bilateral avalia se as taxas diferem em qualquer direção. Sob a hipótese de probabilidades de conversão iguais, some os visitantes convertidos dos dois grupos e divida pelo total de visitantes para obter r. Para tamanhos de grupo nA e nB, o erro padrão é `√(r × (1 − r) × (1/nA + 1/nB))`. Divida a diferença das proporções por esse erro para obter z.

O valor p é a probabilidade, sob essa hipótese, de uma estatística pelo menos tão extrema em qualquer direção. No exemplo, é cerca de 0,153, acima do limite de 0,05. Os dados não estabelecem uma diferença. Isso não prova que as versões têm desempenho igual. Uma mudança estatisticamente significativa também pode ser pequena demais para justificar a implementação.

## Quando usar este teste

Use grupos independentes distribuídos aleatoriamente e uma única comparação planejada de antemão. Verificar repetidamente e parar assim que p ficar abaixo de 0,05 aumenta os falsos positivos. Várias variantes ou métricas também exigem ajustes.

Esta calculadora não realiza o teste z se algum grupo tiver menos de 10 conversões ou 10 não conversões, observadas ou esperadas sob taxas iguais. Para obter as contagens esperadas, multiplique o tamanho de cada grupo pela taxa combinada r e por 1−r, respectivamente. Para contagens pequenas, considere o teste exato de Fisher. Para saber mais sobre probabilidades nas caudas da normal, use a [calculadora de distribuição de probabilidade](/pt/tools/probability-distribution-calculator/).
