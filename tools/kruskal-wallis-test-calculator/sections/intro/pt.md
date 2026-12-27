## Quando usar o teste de Kruskal–Wallis

Este teste de postos compara grupos independentes relativamente a uma variável ordenada, como classificações de satisfação de clientes em três lojas ou tempos de espera em várias clínicas. É adequado a classificações ordinais e medições assimétricas. Cada observação tem de ser independente. Para medições repetidas nas mesmas pessoas em três ou mais condições, considere antes o teste de Friedman.

Cole um grupo por coluna de uma folha de cálculo. Remova os cabeçalhos e use o separador decimal do seu idioma. Os grupos podem ter tamanhos diferentes. Deixe as células em falta vazias usando tabulações para manter os valores seguintes na coluna correta. Os espaços separam valores, mas não assinalam células em falta. A calculadora exige pelo menos duas observações por coluna e funciona no navegador.

## Exemplo com valores empatados

Carregue o exemplo para comparar três grupos de cinco classificações. O primeiro contém 1, 2, 2, 3 e 4. Ao reunir os 15 valores, os dois valores 2 ocupam os postos 2 e 3, pelo que cada um recebe o posto 2,5. Os postos médios dos três grupos são 3,4, 8,1 e 12,5.

A estatística corrigida para empates é H ≈ 10,5051 com 2 graus de liberdade. O valor p aproximado é 0,00523. Ao nível de significância de 5%, isto constitui evidência contra a hipótese nula de que todos os grupos têm a mesma distribuição. Um posto médio mais elevado indica uma tendência para valores mais elevados.

## Como interpretar H e o valor p

H mede a distância entre o posto médio de cada grupo e o posto médio global, ponderada pelo tamanho do grupo. A calculadora corrige os empates e usa a cauda superior de uma distribuição qui-quadrado com menos um grau de liberdade do que o número de grupos. Se todos os valores forem iguais, não há variação de postos a testar.

- A aproximação pode ser pouco fiável se algum grupo tiver menos de cinco observações ou houver muitos empates. Para amostras pequenas, considere um teste de permutação.
- Um valor p baixo não identifica os pares que diferem. Para comparações posteriores, considere o teste de Dunn com um ajuste para testes múltiplos, como o método de Holm.
- Uma diferença de postos pode refletir diferenças de dispersão ou forma. Interprete-a como uma diferença de medianas apenas se as distribuições tiverem formas e dispersões semelhantes. Um valor p elevado não prova igualdade.

Para dois grupos independentes, o [teste U de Mann–Whitney](../mann-whitney-u-test-calculator/) permite compará-los. Para comparar médias sob os pressupostos habituais de normalidade e igualdade de variâncias, use a [ANOVA de um fator](../one-way-anova-calculator/).
