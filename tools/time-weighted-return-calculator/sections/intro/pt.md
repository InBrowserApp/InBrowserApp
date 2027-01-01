## Como calcular a rentabilidade ponderada pelo tempo

A rentabilidade ponderada pelo tempo (TWR ou TWRR) mede o desempenho da carteira neutralizando o efeito dos aportes e das retiradas. Divida o período de investimento a cada fluxo de caixa externo. Em cada intervalo, divida o valor imediatamente anterior ao fluxo pelo valor inicial. Multiplique os fatores de crescimento entre si e subtraia 1. Esse método se chama encadeamento geométrico.

Informe o saldo inicial separadamente. Cole duas colunas em ordem cronológica, sem cabeçalho nem separadores de milhar. A primeira coluna indica o valor da carteira **imediatamente antes** da movimentação. A segunda indica o valor do aporte ou da retirada. Um aporte aumenta o valor inicial do intervalo seguinte e uma retirada o reduz. Inclua a avaliação final com fluxo de 0 se não houver movimentação no encerramento.

## Exemplo com um aporte e uma retirada

Comece com **1.000** e digite as linhas abaixo usando a mesma moeda.

```text
1100 900
1900 -400
1650 0
```

- A carteira sobe para 1.100, com retorno de 10%. Um aporte de 900 eleva o saldo para 2.000.
- O valor cai para 1.900, com retorno de −5%. Após uma retirada de 400, restam 1.500.
- O valor final é de 1.650, com retorno de 10% no último intervalo.

A rentabilidade acumulada é de `1,10 × 0,95 × 1,10 − 1 = 14,95%`. O ganho do investimento em unidades monetárias é de `1650 − 1000 − (900 − 400) = 150`. A calculadora multiplica os fatores antes de arredondar.

## Qual rentabilidade devo comparar?

Compare a TWR com um índice de referência nas mesmas datas, usando os mesmos critérios para taxas e dividendos. Dividendos reinvestidos e negociações dentro da conta são movimentações internas. Se uma distribuição for paga fora da conta, registre o valor como retirada e inclua esse montante na avaliação imediatamente anterior ao pagamento.

O resultado cobre todo o período e não é anualizado. Se você só tiver as datas e os valores dos fluxos e o valor final, use a [calculadora de XIRR](/pt/tools/xirr-calculator/) para obter a rentabilidade anualizada ponderada pelo dinheiro. Os extratos mensais não bastam para calcular a TWR exata quando há movimentações entre avaliações. Sem fluxos externos, a [calculadora de CAGR](/pt/tools/cagr-calculator/) permite anualizar o crescimento entre dois valores.
