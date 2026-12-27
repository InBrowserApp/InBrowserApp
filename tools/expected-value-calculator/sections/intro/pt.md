## Como calcular o valor esperado de uma distribuição de probabilidade?

Digite em cada linha um resultado possível e sua probabilidade. Você pode colar duas colunas de uma planilha sem cabeçalhos nem separadores de milhar. Use o sinal de menos para indicar prejuízo. A probabilidade `1/4` também pode ser escrita como `0,25` ou `25%`. Se usar uma porcentagem, inclua o símbolo %.

O valor esperado, também chamado de esperança matemática, **E(X) = Σ x · P(x)**, é a média de longo prazo. Multiplique cada resultado pela sua probabilidade e some as contribuições. Essa média pode não coincidir com nenhum dos resultados possíveis de uma única tentativa.

## Exemplo com uma probabilidade desconhecida

Uma barraca de feira tem prejuízo de 20 em um dia de pouco movimento, lucro de 10 em um dia normal e lucro de 60 em um dia de muito movimento. Digite estas três linhas usando `?` para a probabilidade de um dia de muito movimento.

```text
-20 25%
10 1/2
60 ?
```

As probabilidades conhecidas somam 0,75. A probabilidade que falta é **0,25**, então as três contribuições são −5, 5 e 15. O lucro diário esperado é **15**, embora a barraca nunca tenha um lucro de exatamente 15 em um único dia.

## O que indicam a variância e o desvio padrão?

A variância é a média dos quadrados dos desvios em relação a E(X), ponderada pelas probabilidades. Neste exemplo, **Var(X) = 825**. O desvio padrão é a raiz quadrada da variância e vale cerca de **28,72**, na mesma unidade do lucro. Duas opções com o mesmo valor esperado podem ter dispersões bem diferentes.

A calculadora confere a soma com frações exatas antes de arredondar os resultados exibidos. Para três resultados igualmente prováveis, digite `1/3` três vezes. Se digitar `0,333` três vezes, a soma será apenas 0,999. Se você tem pesos relativos ou frequências, use a [calculadora de média ponderada](../weighted-average-calculator/). Para uma distribuição normal, binomial ou de Poisson, use a [calculadora de distribuições de probabilidade](../probability-distribution-calculator/).
