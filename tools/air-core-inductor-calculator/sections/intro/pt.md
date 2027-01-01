## Como medir uma bobina com núcleo de ar

Use uma bobina cilíndrica sem núcleo magnético, com uma única camada de espiras igualmente espaçadas. Meça o diâmetro médio **D** entre os centros do fio em lados opostos. Um fio com diâmetro de 1 mm, incluindo a isolação, enrolado bem justo em um molde de 24,4 mm resulta em um diâmetro médio de **25,4 mm**. O comprimento do enrolamento **ℓ** é a distância ocupada pelas espiras ao longo do eixo, sem os terminais. Essa medida difere do comprimento do fio no carretel.

Escolha uma unidade de comprimento para as duas dimensões. Para estimar a indutância de uma bobina existente, selecione “Indutância” e conte as espiras completas. Para projetar uma bobina, selecione “Número de espiras” e informe a indutância desejada em nH, µH ou mH.

## Fórmula de Wheeler para bobinas de camada única

Com o raio médio `r = D / 2` e o comprimento do enrolamento `ℓ` em polegadas, a indutância aproximada em micro-henrys é `L = r² × N² / (9r + 10ℓ)`. A calculadora converte as medidas métricas usando 25,4 mm por polegada.

Para uma bobina com 1 polegada de diâmetro, 1 polegada de comprimento e 20 espiras, temos `L = 0,5² × 20² / (9 × 0,5 + 10 × 1)`, ou cerca de **6,90 µH**. Mantendo o diâmetro e o comprimento, dobrar o número de espiras quadruplica a indutância estimada.

## Quantas espiras são necessárias para 10 µH?

Com as mesmas dimensões, ao isolar N na fórmula obtemos cerca de **24,08 espiras**. Com comprimento de enrolamento fixo, 24 espiras resultam em cerca de 9,93 µH e 25 espiras em cerca de 10,78 µH. Ajuste o espaçamento para manter o comprimento do enrolamento. Se o fio não couber, altere as dimensões e refaça o cálculo. O [conversor de bitolas de fio AWG](/pt/tools/awg-wire-size-converter/) informa o diâmetro do fio nu. Reserve espaço para a isolação.

## Quando medir a indutância real

A aproximação é mais confiável quando o comprimento do enrolamento é maior que o diâmetro multiplicado por 0,4. Pouquíssimas espiras, espaçamento grande, metais próximos e capacitância parasita podem alterar o resultado. Núcleos de ferrite, enrolamentos com várias camadas e espirais planas exigem outros modelos. Para sintonizar um circuito, meça a bobina pronta com um indutímetro e use o valor medido na [calculadora de frequência de ressonância LC](/pt/tools/lc-resonant-frequency-calculator/).
