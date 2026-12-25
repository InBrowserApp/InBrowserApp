## Como calcular a XTIR com as datas dos investimentos

A XTIR (XIRR) mede o retorno anualizado ponderado pelo capital investido. O cálculo considera o valor e a data de cada movimentação. Um aporte em julho tem menos tempo para render que um aporte em janeiro.

Cole duas colunas da planilha sem o cabeçalho, primeiro a data e depois o valor. Use a mesma moeda em todas as linhas. Registre compras e taxas com sinal negativo e saques e distribuições com valores positivos. Se ainda tiver o investimento, inclua o valor de mercado como valor positivo na data de avaliação. Desconsidere dividendos reinvestidos que não saíram da conta.

## Exemplo com um aporte adicional

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Você investiu 1.500 e terminou com 1.650. O ganho de 150 equivale a 10% do total investido. A XTIR é de aproximadamente **12,0487%** porque o segundo aporte ficou investido por apenas 184 dias. Para conferir no Excel ou no Planilhas Google em português, com as datas em A1:A3 e os valores em B1:B3, use `=XTIR(B1:B3;A1:A3)`.

## Como as datas afetam o resultado

A XTIR encontra a taxa anual `r` que faz a soma dos termos `valor / (1 + r)^(dias / 365)` ser igual a zero. A contagem começa no primeiro fluxo de caixa e inclui o dia 29 de fevereiro. O divisor permanece 365. Um prazo curto pode gerar uma taxa anualizada muito alta.

As linhas são ordenadas por data. Os totais incluem cada movimentação individual. A taxa e os dias decorridos consideram apenas os saldos diários diferentes de zero. A calculadora aceita aportes líquidos seguidos de recebimentos líquidos. A alternância de sinais pode gerar várias taxas ou nenhuma solução.

Para fluxos em intervalos regulares, use a [calculadora de TIR](/tools/irr-calculator/). Se você só tiver o valor inicial e o final, experimente a [calculadora de CAGR](/tools/cagr-calculator/). Todos os cálculos ocorrem no navegador.
