## Comparar várias médias de grupos

Uma análise de variância (ANOVA) de um fator compara um resultado numérico entre grupos independentes definidos por um fator. Por exemplo, compare as notas de três turmas com métodos de ensino diferentes. Cole um grupo por coluna, sem linha de cabeçalho. Cada grupo precisa de pelo menos dois valores. Os tamanhos dos grupos podem ser diferentes. Células vazias são ignoradas na própria coluna.

## Interpretar a tabela ANOVA

No exemplo, os grupos são `1, 2, 3`, `3, 4, 5` e `5, 6, 7`. Suas médias são 2, 4 e 6. A hipótese nula afirma que todas as médias populacionais são iguais.

A soma dos quadrados (SS) entre grupos é 24 e a soma dentro dos grupos é 6. Divida cada uma pelos seus graus de liberdade (df) para obter o quadrado médio (MS). Com três grupos e nove observações, os graus de liberdade são 2 e 6. A divisão dos quadrados médios resulta em **F(2, 6) = 12** e um **valor p de cauda direita de 0,008**.

Eta quadrado (η²) é a SS entre grupos dividida pela SS total. Aqui, 24 / 30 = 0,8, então o grupo explica 80% da variação observada. Isso, por si só, não estabelece causalidade.

## Quando este teste é apropriado?

O teste F clássico pressupõe observações independentes, resíduos aproximadamente normais e variâncias populacionais iguais. Compare os desvios padrão amostrais e verifique valores atípicos, especialmente quando os tamanhos dos grupos são diferentes. Para dois grupos independentes com variâncias diferentes, use o [teste t de Welch para duas amostras](../two-sample-t-test-calculator/). Para medições antes e depois nas mesmas pessoas, use o [teste t pareado](../paired-t-test-calculator/).

Um valor p pequeno indica que pelo menos uma média é diferente. Ele não identifica quais grupos diferem. Use um procedimento de comparações múltiplas, como o teste de Tukey, para investigar pares individuais.
