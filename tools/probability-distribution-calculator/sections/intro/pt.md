## Como escolher uma distribuição de probabilidade

Use a **distribuição normal** para uma variável contínua representada por uma curva em forma de sino. A média `μ` indica o centro e o desvio padrão `σ` determina a dispersão. A distribuição normal padrão tem `μ = 0` e `σ = 1`.

Use a **distribuição binomial** para contar sucessos em `n` tentativas independentes com a mesma probabilidade de sucesso `p`. Use a **distribuição de Poisson** para contar eventos em um intervalo de tempo ou espaço quando os eventos ocorrem de forma independente e com taxa média constante. O parâmetro `λ` é o número esperado de eventos nesse intervalo.

## Como informar o evento e seus limites

Escolha **No máximo** para obter `P(X ≤ x)`, **Pelo menos** para obter `P(X ≥ x)` ou **Entre** para obter `P(a ≤ X ≤ b)`. Use números inteiros como limites nas distribuições binomial e de Poisson. Os extremos estão incluídos, então entre 2 e 4 abrange 2, 3 e 4. **Exatamente** fornece a probabilidade de uma única contagem.

Na distribuição normal, os limites podem ser decimais. Como a distribuição é contínua, a probabilidade de um único ponto é zero, e incluir o extremo não altera a probabilidade. O resultado é exibido como probabilidade de 0 a 1 e como porcentagem.

## Exemplos de cálculo

- **Normal.** Com `μ = 0` e `σ = 1`, a probabilidade entre `−1` e `1` é de aproximadamente `0,68268949`, ou `68,268949%`.
- **Binomial.** Com `n = 10` e `p = 0,5`, a probabilidade de obter exatamente `5` sucessos é de `0,24609375`, ou `24,609375%`.
- **Poisson.** Com `λ = 3`, a probabilidade de ocorrerem no máximo `2` eventos é de aproximadamente `0,42319008`, ou `42,319008%`.
