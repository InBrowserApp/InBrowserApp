## Como calcular o valor presente líquido

Informe o valor que você paga hoje como um investimento inicial positivo. Se não houver custo inicial, digite zero. Cole os fluxos de caixa líquidos em ordem cronológica, um por linha. Cada entrada ou saída ocorre no fim de um período e todos os períodos têm a mesma duração. Digite os custos com sinal de menos e mantenha uma linha com `0` para cada período sem fluxo de caixa. Use a mesma moeda para todos os valores.

A taxa de desconto deve corresponder ao período dos fluxos. Use uma taxa anual para fluxos anuais ou uma taxa mensal para fluxos mensais. Por exemplo, se cada linha representa um ano, digite `10` para aplicar uma taxa de 10% ao ano.

## Fórmula e exemplo de cálculo do VPL

Divida cada fluxo de caixa futuro por `(1 + r)^t`, em que `r` é a taxa de desconto na forma decimal e `t` é o número do período. Some os valores presentes e subtraia o investimento inicial. O período 0 não sofre desconto. A calculadora exibe os valores arredondados para duas casas decimais e usa os valores sem arredondamento para calcular o total.

Suponha que uma máquina custe 10.000 hoje e gere 3.000, 4.200 e 6.800 nos três anos seguintes. Com uma taxa de 10%, esses fluxos valem 11.307,29 hoje. Ao subtrair o preço de compra, você obtém um VPL de **1.307,29**. No Excel em inglês, a fórmula equivalente é `=NPV(10%,3000,4200,6800)-10000`. Em português, a função se chama VPL. Subtraia o custo inicial fora da função.

## Como interpretar o resultado

Um VPL positivo indica que, à taxa escolhida, o valor presente dos fluxos previstos supera o custo inicial. Um VPL negativo indica que os fluxos descontados não cobrem esse custo. Experimente uma taxa mais alta ou entradas previstas menores para ver como o resultado reage a mudanças nas suas premissas.

Para pagamentos em datas irregulares, use a função XVPL do Excel (XNPV em inglês). Para estimar quanto um saldo pode crescer com aportes regulares, use a [calculadora de juros compostos](/pt/tools/compound-interest-calculator/).
