## Quando usar o teste de Friedman

Use o teste de Friedman quando as mesmas pessoas avaliam três ou mais projetos ou quando mede os mesmos elementos em várias condições. O resultado pode ser uma avaliação ordinal ou uma medição numérica. As linhas devem ser independentes entre si. Sob a hipótese nula, os rótulos das condições são permutáveis dentro de cada linha.

Cole um intervalo retangular de uma folha de cálculo. Mantenha as condições na mesma ordem para cada pessoa. Remova cabeçalhos e colunas de identificadores, use o separador decimal local e verifique as medições em falta na fonte. Zero conta como medição. A calculadora funciona localmente e requer linhas completas.

## Exemplo com avaliações empatadas

Carregue o exemplo para comparar três projetos avaliados por 12 pessoas. A primeira atribuiu as pontuações 2, 4 e 4. A pontuação mais baixa recebe o posto 1. As pontuações empatadas partilham os postos 2 e 3, pelo que cada uma recebe 2,5. Após ordenar cada linha separadamente, os postos médios são 1,125, 2,083 e 2,792.

A estatística corrigida para empates é Q ≈ 17,522 com 2 graus de liberdade. O valor p aproximado é 0,000157 e W de Kendall é cerca de 0,730. O terceiro projeto tende a receber avaliações mais altas. O teste global, por si só, não indica quais os pares que diferem.

## Interpretar os resultados

- Q mede o desvio das somas dos postos em relação à igualdade. O valor p aproximado vem da cauda superior de uma distribuição qui-quadrado com menos um grau de liberdade do que o número de condições.
- W de Kendall divide Q pelo produto do número de linhas e dos graus de liberdade. Varia de 0 para somas de postos iguais a 1 para concordância completa na ordenação. Se todos os valores estiverem empatados em cada linha, não há ordenação a testar.
- Com poucas linhas, poucas condições ou muitos empates, verifique a aproximação com um teste de permutação que embaralhe os rótulos dentro das linhas. O aviso segue as [orientações do SciPy sobre a dimensão da amostra](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Para duas condições emparelhadas, considere o [teste dos postos sinalizados de Wilcoxon](../wilcoxon-signed-rank-test-calculator/). Para várias comparações posteriores, corrija os testes múltiplos com um método como o de Holm. Para grupos independentes, use o [teste de Kruskal–Wallis](../kruskal-wallis-test-calculator/).
