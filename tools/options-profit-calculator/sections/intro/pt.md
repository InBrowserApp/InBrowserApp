## Como calcular o lucro de opções no vencimento

Escolha uma call ou put e indique se você a comprou ou vendeu para abrir uma posição. Informe o preço de exercício, o prêmio por ação e um possível preço da ação no vencimento na mesma moeda. Confira o tamanho do contrato com sua corretora. Uma opção padrão sobre ações dos EUA geralmente cobre 100 ações. Use esta calculadora somente se o número de ações entregues corresponder aos multiplicadores do preço de exercício e do prêmio. Ela exclui contratos ajustados não padronizados.

Por exemplo, compre uma call com preço de exercício de 100 e prêmio de 4 por ação. Com 100 ações por contrato, você paga **400**. Se a ação terminar em 110, a call vale 10 por ação. Após o prêmio, seu lucro é **600**. A 102, a call ainda tem valor, mas você perde **200**. O preço de equilíbrio é **104**.

## Fórmulas de resultado de call e put

Seja `S` o preço da ação no vencimento, `K` o preço de exercício e `P` o prêmio por ação. Multiplique o resultado por ação pelo número de contratos e pelo número de ações por contrato.

- **Call comprada**: lucro por ação `max(S − K, 0) − P`. Equilíbrio: `K + P`.
- **Put comprada**: lucro por ação `max(K − S, 0) − P`. Equilíbrio: `K − P`. Se o prêmio superar o preço de exercício, nenhum preço não negativo da ação atingirá o equilíbrio.
- **Posições vendidas** invertem o sinal do lucro do comprador. O vendedor recebe o prêmio e assume a obrigação de entregar ou comprar ações se for designado para o exercício.

## O que limita o ganho ou a perda?

O comprador pode perder todo o prêmio. Uma ação pode cair a zero, limitando o ganho do comprador de uma put e a perda do vendedor. Uma ação não tem preço máximo fixo, portanto o vendedor de uma call descoberta enfrenta perda potencial ilimitada. O gráfico mostra uma faixa finita de preços.

O cálculo pressupõe uma única posição em opções mantida até o vencimento. Exclui financiamento, custos de negociação, impostos e ações que compensem a posição. Antes do vencimento, o tempo restante e a volatilidade também afetam o preço da opção. Para uma posição separada em ações, use a [calculadora de lucro com ações](../stock-profit-calculator/). Para expressar um ganho em relação ao valor investido, experimente a [calculadora de ROI](../roi-calculator/).
