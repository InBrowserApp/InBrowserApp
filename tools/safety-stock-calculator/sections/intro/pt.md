## Quanto estoque de segurança manter?

O estoque de segurança é uma reserva adicional de um item para o caso de a demanda aumentar ou a entrega demorar mais. Use as mesmas unidades e a mesma base de tempo para demanda e prazo, como dias corridos. Inclua dias sem demanda. As vendas durante faltas de estoque podem subestimar a demanda real.

## Método de máximo e média

Subtraia a demanda esperada durante o prazo da quantidade necessária se a demanda diária máxima persistisse durante o maior prazo.

`Estoque de segurança = demanda diária máxima × prazo máximo − demanda diária média × prazo médio`

Exemplo: uma loja vende em média 40 unidades por dia, com pico de 60. As entregas levam em média 9 dias e no máximo 12 dias. A reserva é `60 × 12 − 40 × 9 = 360` unidades. Somando 360 unidades de demanda esperada, o ponto de pedido é 720. O método pode superestimar a reserva se os máximos raramente coincidirem. Ele não garante um nível de serviço.

## Estoque de segurança por nível de serviço

Um nível de serviço por ciclo de 95% busca cerca de 95 ciclos de reposição em 100 sem falta de estoque. A taxa de atendimento mede a parcela das unidades fornecidas imediatamente. A calculadora usa uma aproximação normal unilateral.

`Estoque de segurança = z × √(L × σD² + D² × σL²)`

`D` é a demanda diária média e `L` é o prazo médio em dias. Use a [calculadora de desvio padrão](../standard-deviation-percentile-calculator/) com a demanda diária para `σD` e com os prazos de entrega para `σL`. Com prazo fixo de 9 dias, desvio padrão diário de 8 e meta de 95%, a reserva é cerca de `1.645 × 8 × √9`, arredondada para cima a 40 unidades.

O modelo pressupõe demandas diárias independentes com médias estáveis e prazo independente da demanda. Compare o resultado com faltas reais, especialmente para itens sazonais ou vendidos raramente. Na revisão contínua, compare a posição de estoque com o [ponto de pedido](../reorder-point-calculator/). Para decidir quanto pedir, use a [calculadora EOQ](../eoq-calculator/).
