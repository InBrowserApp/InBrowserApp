## Quando usar o teste U de Mann–Whitney

O teste U de Mann–Whitney, também chamado teste da soma de postos de Wilcoxon, compara duas amostras independentes pela ordem das observações. Por exemplo, compare avaliações de satisfação de dois grupos de clientes. Insira cada resposta uma vez, inclusive pontuações repetidas. Use a mesma escala nos dois grupos.

A hipótese nula é que os dois grupos vêm da mesma distribuição. O teste é sensível à tendência de um grupo apresentar valores maiores. Interpretar uma diferença como deslocamento das medianas exige formas e dispersões semelhantes. Um valor p alto não demonstra que os grupos são equivalentes.

## Como interpretar U e o tamanho do efeito

Experimente A = `5 7 8 9 10` e B = `1 2 3 4 6`. Dos 25 pares com uma observação de cada grupo, A é maior em 24. A calculadora fornece **U(A) = 24**, **U(B) = 1**, valor p bilateral de aproximadamente **0.01587** e correlação bisserial de postos de **0.92**.

Cada empate contribui com meio ponto para cada grupo. Algumas tabelas apresentam apenas o menor U. Aqui o sinal de `2 × U(A) / (nA × nB) − 1` mostra a direção do efeito. Valores positivos indicam pontuações maiores em A. Escolha uma hipótese unilateral antes de examinar os resultados.

## Como os valores p são calculados

Com até 40 observações no total, a calculadora reúne os postos, atribui postos médios aos empates e conta todas as atribuições possíveis aos grupos com os tamanhos originais. O valor p bilateral é o dobro da menor probabilidade de cauda inclusiva, limitado a 1. Outros programas podem tratar empates de forma diferente.

Para amostras maiores, usa uma aproximação normal com ajuste para empates e correção de continuidade de 0,5. Tenha cautela se um grupo for pequeno ou muitas observações compartilharem um posto. Se todas as observações forem iguais, os postos não variam.

Para comparar médias independentes, consulte o [teste t para duas amostras](../two-sample-t-test-calculator/). Para medições repetidas nas mesmas pessoas, considere o [teste t pareado](../paired-t-test-calculator/) se as diferenças forem aproximadamente normais, ou o teste de postos sinalizados de Wilcoxon se forem simétricas.
