## Quando usar o teste de McNemar

Use este teste quando cada pessoa ou elemento tiver dois resultados sim/não, por exemplo respostas à mesma pergunta antes e depois de uma oficina. Os pares devem ser independentes entre si. Inclua apenas pares completos. Os totais separados dos dois momentos não indicam quantas pessoas mudaram de resposta.

Também pode comparar dois classificadores no mesmo conjunto de teste. Use o primeiro modelo para as linhas e o segundo para as colunas. Conte uma previsão correta como sim e um erro como não. Uma [matriz de confusão](../confusion-matrix-calculator/) separada para cada modelo não indica se falharam nos mesmos casos.

## Como introduzir uma tabela emparelhada

Cole estas duas linhas em qualquer célula ou carregue o exemplo. A primeira linha contém as pessoas que responderam sim antes. A primeira coluna contém as que responderam sim depois.

```text
18  2
12  18
```

De 50 pessoas, 18 responderam sim ambas as vezes e 18 responderam não ambas as vezes. Duas mudaram de sim para não e 12 de não para sim. A percentagem de respostas sim subiu de 40% para 60%, um aumento de 20 pontos percentuais.

## Como é calculado o valor p exato

Seja `b` o número de mudanças de sim para não e `c` o de mudanças de não para sim. Sob a hipótese nula de proporções marginais iguais, ambas as direções são igualmente prováveis entre os pares que mudaram. Com `X ~ Binomial(b + c, 0.5)`, o valor p bilateral é `min(1, 2 × P(X ≤ min(b, c)))`.

Aqui mudaram 14 pares e a menor contagem é 2, dando `p ≈ 0.01294`. Isto é evidência contra a igualdade das proporções. Não prova que a oficina causou a mudança. Quando ninguém muda, a calculadora apresenta as percentagens e deixa o valor p em branco.

O teste exato funciona mesmo com poucos pares discordantes. Um programa que use uma aproximação do qui-quadrado, com ou sem correção de continuidade, pode dar outro resultado. Para dois grupos independentes com resultados binários, use o [teste exato de Fisher](../fishers-exact-test-calculator/). Para medições numéricas emparelhadas, considere o [teste t emparelhado](../paired-t-test-calculator/).
